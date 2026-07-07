from __future__ import annotations

import asyncio
import sys
import unittest
from pathlib import Path
from unittest.mock import AsyncMock, patch

sys.path.insert(0, str(Path(__file__).resolve().parent))

from opencode import OpenCodeCLI


class _FakeProcess:
    def __init__(self) -> None:
        self.communicate = AsyncMock(return_value=(b'{"ok": true}', b""))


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

    async def test_send_prompt_passes_prompt_as_arg_and_closes_stdin(self) -> None:
        cli = OpenCodeCLI(Path("src"), Path("system.md"), Path("rules"))
        cli._codex_bin = "codex"
        cli._started = True

        fake_process = _FakeProcess()

        with patch(
            "asyncio.create_subprocess_exec",
            new=AsyncMock(return_value=fake_process),
        ) as create_subprocess_exec:
            await cli.send_prompt("create a market quotes template", timeout=1)

        args = create_subprocess_exec.call_args.args
        kwargs = create_subprocess_exec.call_args.kwargs

        self.assertEqual(args[:2], ("codex", "exec"))
        self.assertEqual(args[-1], "create a market quotes template")
        self.assertIs(kwargs["stdin"], asyncio.subprocess.DEVNULL)
        fake_process.communicate.assert_awaited_once_with()


if __name__ == "__main__":
    unittest.main()
