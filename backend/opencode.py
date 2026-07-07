from __future__ import annotations

import asyncio
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path
from typing import Optional

JSON_START = "<<<JSON_START>>>"
JSON_END = "<<<JSON_END>>>"


class OpenCodeCLI:
    """Manages codex exec calls for agent pipeline stages."""

    def __init__(self, project_src: Path, system_prompt_path: Path, rules_dir: Path):
        self.project_src = project_src
        self.system_prompt_path = system_prompt_path
        self.rules_dir = rules_dir
        self._codex_bin: Optional[str] = None
        self._started = False

    async def start(self) -> None:
        """Validate that codex CLI is available and resolve full path."""
        # On Windows, `codex` can resolve to codex.ps1 under PowerShell execution
        # policy. Prefer the cmd shim so asyncio can spawn it non-interactively.
        codex_path = shutil.which("codex.cmd") or shutil.which("codex")
        if not codex_path:
            raise RuntimeError("codex CLI not found in PATH")
        self._codex_bin = codex_path
        self._started = True

    async def send_prompt(
        self,
        prompt: str,
        output_schema: Optional[Path] = None,
        timeout: float = 120.0,
    ) -> tuple[str, Optional[str]]:
        """
        Execute codex exec as a one-shot process.
        Returns (final_message_text, stderr_text_or_None).
        Raises TimeoutError on timeout.
        """
        if not self._started or not self._codex_bin:
            raise RuntimeError("OpenCodeCLI not started")

        cmd = [
            self._codex_bin, "exec",
            "--cd", str(self.project_src),
            "--ephemeral",
            "--sandbox", "workspace-write",
            "--dangerously-bypass-approvals-and-sandbox",
        ]

        if output_schema and output_schema.exists():
            cmd.extend(["--output-schema", str(output_schema)])

        full_prompt = self._build_full_prompt(prompt)
        output_file = Path(tempfile.gettempdir()) / f"codex-last-message-{os.getpid()}-{id(self)}.txt"
        cmd.extend(["--output-last-message", str(output_file)])
        # Use stdin for the prompt to avoid Windows command-line length limits.
        cmd.append("-")

        creationflags = subprocess.CREATE_NEW_PROCESS_GROUP if os.name == "nt" else 0
        env = os.environ.copy()
        env.setdefault("NO_COLOR", "1")

        process = await asyncio.create_subprocess_exec(
            *cmd,
            stdin=asyncio.subprocess.PIPE,
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE,
            env=env,
            creationflags=creationflags,
        )

        try:
            stdout, stderr = await asyncio.wait_for(
                process.communicate(input=full_prompt.encode("utf-8")),
                timeout=timeout,
            )
        except asyncio.TimeoutError:
            await self._kill_process_tree(process)
            raise TimeoutError(f"codex exec timed out after {timeout}s")

        output = ""
        if output_file.exists():
            output = output_file.read_text(encoding="utf-8", errors="replace")
            try:
                output_file.unlink()
            except OSError:
                pass
        if not output and stdout:
            output = stdout.decode(errors="replace")
        error = stderr.decode(errors="replace") if stderr else None

        return output, error

    async def send_correction(
        self, correction: str, output_schema: Optional[Path] = None, timeout: float = 120.0
    ) -> tuple[str, Optional[str]]:
        """Send a correction instruction (separate codex exec call)."""
        prompt = (
            f"CORRECTION: {correction}\n\n"
            "Please regenerate your previous output incorporating this correction."
        )
        return await self.send_prompt(prompt, output_schema, timeout)

    def _build_full_prompt(self, prompt: str) -> str:
        """Build the full prompt. The stage template is self-contained;
        codex auto-loads .codex/context and .codex/rules for additional guidance."""
        return prompt

    async def stop(self) -> None:
        """No persistent process to clean up."""
        self._started = False

    async def _kill_process_tree(self, process: asyncio.subprocess.Process) -> None:
        """Best-effort cleanup for codex and any shell shim child process."""
        if process.returncode is not None:
            return

        if os.name == "nt":
            killer = await asyncio.create_subprocess_exec(
                "taskkill",
                "/PID",
                str(process.pid),
                "/T",
                "/F",
                stdout=asyncio.subprocess.DEVNULL,
                stderr=asyncio.subprocess.DEVNULL,
            )
            await killer.communicate()
        else:
            process.kill()

        try:
            await asyncio.wait_for(process.wait(), timeout=5)
        except asyncio.TimeoutError:
            process.kill()
            await process.wait()


def extract_json(output: str) -> Optional[dict]:
    """Extract JSON from output — first try markers, then look for raw JSON object."""
    # Try markers first (for non-schema mode)
    pattern = re.compile(
        re.escape(JSON_START) + r"\s*(.*?)\s*" + re.escape(JSON_END),
        re.DOTALL,
    )
    match = pattern.search(output)
    if match:
        try:
            return json.loads(match.group(1))
        except json.JSONDecodeError:
            pass

    # Fall back: find the first JSON object in the output (for --output-schema mode)
    return _extract_raw_json_object(output)


def _extract_raw_json_object(text: str) -> Optional[dict]:
    """Find the first balanced JSON object in a string."""
    start_idx = text.find("{")
    if start_idx == -1:
        return None

    depth = 0
    in_string = False
    escape_next = False

    for i in range(start_idx, len(text)):
        c = text[i]

        if escape_next:
            escape_next = False
            continue

        if c == "\\":
            escape_next = True
            continue

        if c == '"':
            in_string = not in_string
            continue

        if in_string:
            continue

        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                candidate = text[start_idx:i + 1]
                try:
                    return json.loads(candidate)
                except json.JSONDecodeError:
                    return None

    return None


def validate_json_schema(data: dict, schema: dict) -> list[str]:
    """Validate data against a JSON Schema. Returns list of error messages (empty = valid)."""
    try:
        import jsonschema
        validator = jsonschema.Draft7Validator(schema)
        errors = list(validator.iter_errors(data))
        return [e.message for e in errors]
    except ImportError:
        return []
