from __future__ import annotations

import asyncio
import shutil
from pathlib import Path
from typing import Optional

REPO_CACHE = Path("repo-cache")
WORKTREE_BASE = Path("worktrees")


class WorktreeManager:
    """Manages git worktrees for task isolation."""

    def __init__(self, repo_cache: Path = REPO_CACHE, worktree_base: Path = WORKTREE_BASE):
        self.repo_cache = repo_cache
        self.worktree_base = worktree_base
        self._active: dict[str, Path] = {}

    async def update_cache(self) -> None:
        """Fetch latest from origin main in the repo cache."""
        if not self.repo_cache.exists():
            return  # No cache repo — skip update
        proc = await asyncio.create_subprocess_exec(
            "git", "fetch", "origin", "main",
            cwd=str(self.repo_cache),
            stdout=asyncio.subprocess.DEVNULL,
            stderr=asyncio.subprocess.DEVNULL,
        )
        await proc.wait()

    async def create_worktree(self, task_id: str) -> Path:
        """Create a new git worktree for the task."""
        branch = f"feature/agent-{task_id}"
        worktree_path = self.worktree_base / task_id
        worktree_path.parent.mkdir(parents=True, exist_ok=True)

        if self.repo_cache.exists():
            proc = await asyncio.create_subprocess_exec(
                "git", "worktree", "add", str(worktree_path), "-b", branch,
                cwd=str(self.repo_cache),
                stdout=asyncio.subprocess.PIPE,
                stderr=asyncio.subprocess.PIPE,
            )
            await proc.wait()

        self._active[task_id] = worktree_path
        return worktree_path

    async def install_deps(self, task_id: str) -> None:
        """Run pnpm install in the worktree."""
        path = self._active.get(task_id)
        if not path or not path.exists():
            return
        proc = await asyncio.create_subprocess_exec(
            "pnpm", "install",
            cwd=str(path),
            stdout=asyncio.subprocess.DEVNULL,
            stderr=asyncio.subprocess.DEVNULL,
        )
        await proc.wait()

    async def remove_worktree(self, task_id: str) -> None:
        """Remove a worktree and prune the branch."""
        path = self._active.pop(task_id, None)
        if not path:
            return

        # git worktree remove
        if self.repo_cache.exists():
            proc = await asyncio.create_subprocess_exec(
                "git", "worktree", "remove", str(path), "--force",
                cwd=str(self.repo_cache),
                stdout=asyncio.subprocess.DEVNULL,
                stderr=asyncio.subprocess.DEVNULL,
            )
            await proc.wait()

            # Delete the branch
            branch = f"feature/agent-{task_id}"
            await asyncio.create_subprocess_exec(
                "git", "branch", "-D", branch,
                cwd=str(self.repo_cache),
                stdout=asyncio.subprocess.DEVNULL,
                stderr=asyncio.subprocess.DEVNULL,
            )

        # Remove directory
        if path.exists():
            shutil.rmtree(path, ignore_errors=True)

    async def push_branch(self, task_id: str) -> Optional[str]:
        """Push the worktree branch and return the commit hash."""
        path = self._active.get(task_id)
        if not path or not path.exists():
            return None

        # Stage all changes
        proc = await asyncio.create_subprocess_exec(
            "git", "add", ".",
            cwd=str(path),
            stdout=asyncio.subprocess.DEVNULL,
        )
        await proc.wait()

        # Commit
        commit_msg = f"feat(agent): {task_id}\n\nTask: {task_id}\nCo-authored-by: Agent"
        proc = await asyncio.create_subprocess_exec(
            "git", "commit", "-m", commit_msg,
            cwd=str(path),
            stdout=asyncio.subprocess.DEVNULL,
            stderr=asyncio.subprocess.DEVNULL,
        )
        await proc.wait()

        # Get commit hash
        proc = await asyncio.create_subprocess_exec(
            "git", "rev-parse", "HEAD",
            cwd=str(path),
            stdout=asyncio.subprocess.PIPE,
        )
        stdout, _ = await proc.communicate()
        return stdout.decode().strip() if stdout else None


worktree_mgr = WorktreeManager()
