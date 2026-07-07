from __future__ import annotations

import asyncio
import sys
import unittest
from pathlib import Path
from unittest.mock import AsyncMock, patch

sys.path.insert(0, str(Path(__file__).resolve().parent))

from opencode import OpenCodeCLI


class _FakeProcess:
    def __init__(self, output_path: Path) -> None:
        async def communicate(input: bytes | None = None):
            output_path.write_text('{"ok": true}', encoding="utf-8")
            return (b"", b"")

        self.communicate = AsyncMock(side_effect=communicate)


class OpenCodeCLITests(unittest.IsolatedAsyncioTestCase):
    async def test_start_prefers_cmd_shim(self) -> None:
        cli = OpenCodeCLI(Path("src"), Path("system.md"), Path("rules"))

        def fake_which(name: str) -> str | None:
            return {
                "codex.cmd": r"C:\Program Files\nodejs\codex.cmd",
                "codex": r"C:\Program Files\nodejs\codex.ps1",
            }.get(name)

        with patch("shutil.which", side_effect=fake_which):
            await cli.start()

        self.assertEqual(cli._codex_bin, r"C:\Program Files\nodejs\codex.cmd")
        self.assertTrue(cli._started)

    async def test_send_prompt_uses_stdin_and_reads_last_message_file(self) -> None:
        cli = OpenCodeCLI(Path("src"), Path("system.md"), Path("rules"))
        cli._codex_bin = "codex"
        cli._started = True

        fake_process: _FakeProcess | None = None

        async def fake_create_subprocess_exec(*args, **kwargs):
            nonlocal fake_process
            output_path = Path(args[args.index("--output-last-message") + 1])
            fake_process = _FakeProcess(output_path)
            return fake_process

        with patch("asyncio.create_subprocess_exec", side_effect=fake_create_subprocess_exec) as create_subprocess_exec:
            output, _ = await cli.send_prompt("create a market quotes template", timeout=1)

        args = create_subprocess_exec.call_args.args
        kwargs = create_subprocess_exec.call_args.kwargs

        self.assertEqual(args[:2], ("codex", "exec"))
        self.assertEqual(args[-1], "-")
        self.assertIn("--output-last-message", args)
        self.assertIs(kwargs["stdin"], asyncio.subprocess.PIPE)
        self.assertEqual(output, '{"ok": true}')
        assert fake_process is not None
        fake_process.communicate.assert_awaited_once_with(input=b"create a market quotes template")


if __name__ == "__main__":
    unittest.main()
