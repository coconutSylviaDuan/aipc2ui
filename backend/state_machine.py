from __future__ import annotations

import json
import asyncio
import uuid
import time
import re
from pathlib import Path
from dataclasses import dataclass, field
from enum import Enum
from typing import Optional, Any

# ─── Stage Enum ───────────────────────────────────────────────

class Stage(str, Enum):
    INIT = "INIT"
    GENERATING_SPEC = "GENERATING_SPEC"
    AWAITING_SPEC_REVIEW = "AWAITING_SPEC_REVIEW"
    RETRIEVING_ASSETS = "RETRIEVING_ASSETS"
    MATCHING_ASSETS = "MATCHING_ASSETS"
    AWAITING_MATCH_REVIEW = "AWAITING_MATCH_REVIEW"
    GENERATING_PLAN = "GENERATING_PLAN"
    AWAITING_PLAN_REVIEW = "AWAITING_PLAN_REVIEW"
    GENERATING_TASKS = "GENERATING_TASKS"
    AWAITING_TASKS_REVIEW = "AWAITING_TASKS_REVIEW"
    IMPLEMENTING = "IMPLEMENTING"
    VALIDATING = "VALIDATING"
    REPAIRING = "REPAIRING"
    BLOCKED = "BLOCKED"
    PUSHING = "PUSHING"
    COMPLETED = "COMPLETED"
    CANCELLED = "CANCELLED"

# ─── State Machine ────────────────────────────────────────────

STAGE_TRANSITIONS: dict[Stage, dict[str, Stage]] = {
    Stage.INIT:                {"start_spec": Stage.GENERATING_SPEC},
    Stage.GENERATING_SPEC:     {"done": Stage.AWAITING_SPEC_REVIEW},
    Stage.AWAITING_SPEC_REVIEW: {
        "confirm": Stage.RETRIEVING_ASSETS,
        "reject": Stage.CANCELLED,
        "correct": Stage.GENERATING_SPEC,
    },
    Stage.RETRIEVING_ASSETS:   {"done": Stage.MATCHING_ASSETS},
    Stage.MATCHING_ASSETS:     {"done": Stage.AWAITING_MATCH_REVIEW},
    Stage.AWAITING_MATCH_REVIEW: {
        "confirm": Stage.GENERATING_PLAN,
        "reject": Stage.RETRIEVING_ASSETS,
        "correct": Stage.MATCHING_ASSETS,
    },
    Stage.GENERATING_PLAN:     {"done": Stage.AWAITING_PLAN_REVIEW},
    Stage.AWAITING_PLAN_REVIEW: {
        "confirm": Stage.GENERATING_TASKS,
        "reject": Stage.MATCHING_ASSETS,
        "correct": Stage.GENERATING_PLAN,
    },
    Stage.GENERATING_TASKS:    {"done": Stage.AWAITING_TASKS_REVIEW},
    Stage.AWAITING_TASKS_REVIEW: {
        "confirm": Stage.COMPLETED,
        "reject": Stage.GENERATING_PLAN,
        "correct": Stage.GENERATING_TASKS,
    },
}


@dataclass
class TaskState:
    task_id: str
    stage: Stage = Stage.INIT
    stage_history: list[dict] = field(default_factory=list)
    requirement_raw: str = ""
    business_type: str = "EFICC"
    structured_requirement: Optional[dict] = None
    candidate_assets: Optional[dict] = None
    match_result: Optional[dict] = None
    plan: Optional[dict] = None
    tasks_markdown: str = ""
    corrections: list[dict] = field(default_factory=list)
    logs: list[dict] = field(default_factory=list)
    error: Optional[str] = None
    created_at: float = field(default_factory=time.time)

    def transition(self, action: str) -> bool:
        current = self.stage
        transitions = STAGE_TRANSITIONS.get(current, {})
        if action not in transitions:
            return False
        self.stage = transitions[action]
        self.stage_history.append({
            "from": current.value,
            "to": self.stage.value,
            "action": action,
            "timestamp": time.time(),
        })
        return True

    def add_correction(self, opinion: str) -> None:
        self.corrections.append({
            "index": len(self.corrections) + 1,
            "opinion": opinion,
            "timestamp": time.time(),
        })

    def add_log(self, content: str, level: str = "info") -> None:
        self.logs.append({
            "content": content,
            "level": level,
            "timestamp": time.time(),
        })


class AgentStateManager:
    """Manages all task states with concurrency control."""

    def __init__(self, max_concurrent: int = 2):
        self._tasks: dict[str, TaskState] = {}
        self._semaphore = asyncio.Semaphore(max_concurrent)

    def create_task(self, requirement: str, business_type: str = "EFICC") -> TaskState:
        task_id = f"task-{uuid.uuid4().hex[:8]}"
        state = TaskState(task_id=task_id, requirement_raw=requirement, business_type=business_type)
        self._tasks[task_id] = state
        return state

    def get_task(self, task_id: str) -> Optional[TaskState]:
        return self._tasks.get(task_id)

    async def acquire(self) -> None:
        await self._semaphore.acquire()

    def release(self) -> None:
        self._semaphore.release()


agent_state = AgentStateManager()
