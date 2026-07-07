"""
A2UI Agent Engine — FastAPI Orchestrator
Phase 1: Stages 0-5 (Init → Spec → Assets → Match → Plan → Tasks)
"""

from __future__ import annotations

import asyncio
import json
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from state_machine import Stage, TaskState, agent_state
from opencode import OpenCodeCLI, extract_json, JSON_START, JSON_END
from worktree import worktree_mgr
from registry_client import registry_client

# ─── Paths ────────────────────────────────────────────────────

SRC_DIR = Path(__file__).resolve().parent.parent / "src"
CODEX_DIR = SRC_DIR / ".codex"
SYSTEM_PROMPT = CODEX_DIR / "system-prompt.md"
RULES_DIR = CODEX_DIR / "rules"
PROMPTS_DIR = CODEX_DIR / "prompts"
SCHEMAS_DIR = CODEX_DIR / "schemas"

SCHEMA_STAGE1 = SCHEMAS_DIR / "stage1-spec.json"
SCHEMA_STAGE3 = SCHEMAS_DIR / "stage3-match.json"
SCHEMA_STAGE4 = SCHEMAS_DIR / "stage4-plan.json"

# ─── App ──────────────────────────────────────────────────────

app = FastAPI(title="A2UI Agent Engine", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── WebSocket Manager ────────────────────────────────────────

class ConnectionManager:
    def __init__(self):
        self._connections: dict[str, WebSocket] = {}

    async def connect(self, task_id: str, ws: WebSocket) -> None:
        await ws.accept()
        self._connections[task_id] = ws

    def disconnect(self, task_id: str) -> None:
        self._connections.pop(task_id, None)

    async def send_event(self, task_id: str, event_type: str, payload: dict) -> None:
        ws = self._connections.get(task_id)
        if ws:
            try:
                await ws.send_json({"type": event_type, **payload})
            except Exception:
                self.disconnect(task_id)

ws_manager = ConnectionManager()


async def push_stage(state: TaskState, stage: Optional[Stage] = None) -> None:
    """Push current stage to frontend."""
    await ws_manager.send_event(state.task_id, "stage_change", {
        "stage": (stage or state.stage).value,
        "timestamp": __import__("time").time(),
    })


async def push_log(state: TaskState, content: str, level: str = "info") -> None:
    state.add_log(content, level)
    await ws_manager.send_event(state.task_id, "log", {
        "content": content,
        "level": level,
        "timestamp": state.logs[-1]["timestamp"],
    })


async def push_result(state: TaskState, stage: Stage, result: dict) -> None:
    await ws_manager.send_event(state.task_id, "result", {
        "stage": stage.value,
        "data": result,
    })


async def push_error(state: TaskState, error: str) -> None:
    state.error = error
    await ws_manager.send_event(state.task_id, "error", {"message": error})


# ─── Orchestrator ─────────────────────────────────────────────

async def load_prompt_template(filename: str) -> str:
    path = PROMPTS_DIR / filename
    if path.exists():
        return path.read_text(encoding="utf-8")
    return ""


def fill_template(template: str, **kwargs) -> str:
    result = template
    for key, value in kwargs.items():
        placeholder = f"{{{{{key}}}}}"
        result = result.replace(placeholder, str(value))
    return result


def _unique_strings(values: list[object]) -> list[str]:
    seen: set[str] = set()
    result: list[str] = []
    for value in values:
        if not isinstance(value, str) or not value:
            continue
        if value in seen:
            continue
        seen.add(value)
        result.append(value)
    return result


def _collect_candidate_asset_ids(structured_requirement: dict) -> list[str]:
    """Collect Registry asset ids selected during Stage 1."""
    values: list[object] = []
    values.extend(structured_requirement.get("candidate_asset_ids", []))
    values.extend(structured_requirement.get("detail_asset_ids", []))

    for key in ("required_components", "required_templates"):
        for item in structured_requirement.get(key, []):
            if not isinstance(item, dict):
                continue
            values.extend(item.get("candidate_asset_ids", []))
            values.extend(item.get("existing_candidates", []))

    return _unique_strings(values)


async def run_stage_0(state: TaskState) -> None:
    """Task initialization."""
    await push_log(state, "任务已受理，正在初始化工作区...")
    await push_stage(state, Stage.INIT)

    has_cache = worktree_mgr.repo_cache.exists()

    if has_cache:
        await push_log(state, "更新代码缓存...")
        await worktree_mgr.update_cache()

        await push_log(state, "创建独立工作区...")
        await worktree_mgr.create_worktree(state.task_id)

        await push_log(state, "安装项目依赖...")
        await worktree_mgr.install_deps(state.task_id)
    else:
        await push_log(state, "跳过工作区创建（repo-cache 未配置，分析模式）")

    await push_log(state, "工作区已就绪")
    state.transition("start_spec")


def _build_context_block() -> str:
    """Load context files and embed them directly into the prompt."""
    ctx_dir = CODEX_DIR / "context"
    blocks = []
    for name in ["components.md", "templates.md", "apis.md", "conventions.md"]:
        path = ctx_dir / name
        if path.exists():
            content = path.read_text(encoding="utf-8")
            blocks.append(f"### {name}\n\n{content}")
    return "\n\n".join(blocks)


async def _legacy_run_stage_1(state: TaskState, opencode: OpenCodeCLI) -> None:
    """Requirement structuring."""
    await push_log(state, "正在分析需求...")
    await push_stage(state, Stage.GENERATING_SPEC)
    await push_log(state, f"原始需求: {state.requirement_raw}")

    context_block = _build_context_block()

    # Build business_type instruction
    if state.business_type:
        bt_instruction = (
            f"## Business Type\n\n"
            f"The user has selected: **{state.business_type}**. "
            f"Use this as the business_type in your output.\n\n"
        )
    else:
        bt_instruction = (
            f"## Business Type\n\n"
            f"Determine the business_type from the requirement: "
            f"EFICC (trading platforms), 道合 (trading interface system), or 通用 (general-purpose). "
            f"If unclear, default to 通用.\n\n"
        )

    template = await load_prompt_template("stage1-structure.md")
    prompt_body = fill_template(
        template,
        user_requirement=state.requirement_raw,
    )
    prompt = (
        "DO NOT use shell commands or tools. All context is provided below.\n\n"
        "## Project Context (already loaded — do NOT try to read files)\n\n"
        f"{context_block}\n\n"
        "---\n\n"
        f"{bt_instruction}"
        "IMPORTANT: The exact user requirement to analyze is below.\n\n"
        f"USER_REQUIREMENT_START\n{state.requirement_raw}\nUSER_REQUIREMENT_END\n\n"
        "Analyze that requirement, then follow the stage instructions below.\n\n"
        f"{prompt_body}"
    )

    # Add current correction context if any
    if state.corrections:
        correction_text = "\n".join(
            f"- Correction {c['index']}: {c['opinion']}" for c in state.corrections
        )
        prompt += f"\n\n## Previous Corrections Applied\n{correction_text}"

    output, err = await opencode.send_prompt(prompt, timeout=300)
    if err:
        await push_log(state, f"codex stderr: {err}", "warn")

    await push_log(state, "Codex 分析完成，解析结果...")

    data = extract_json(output)
    if not data:
        await push_log(state, f"Codex raw output (first 500 chars): {output[:500]}")
        await push_error(state, "OpenCode 输出解析失败")
        raise ValueError("Failed to parse OpenCode output")

    state.structured_requirement = data
    state.transition("done")
    await push_log(state, "需求结构化完成")
    await push_result(state, Stage.GENERATING_SPEC, data)
    await push_stage(state)


async def _legacy_run_stage_2(state: TaskState) -> None:
    """Asset retrieval (mock mode)."""
    await push_log(state, "正在拉取资产...")
    await push_stage(state, Stage.RETRIEVING_ASSETS)

    # Scan local components as mock Registry data
    components_dir = Path(__file__).resolve().parent.parent / "src" / "components"
    templates_dir = Path(__file__).resolve().parent.parent / "src" / "templates"

    components = []
    if components_dir.exists():
        for f in components_dir.rglob("*.tsx"):
            components.append({
                "name": f.stem,
                "path": str(f.relative_to(components_dir.parent)),
                "type": "component",
            })

    templates = []
    if templates_dir.exists():
        for f in templates_dir.rglob("*.tsx"):
            templates.append({
                "name": f.stem,
                "path": str(f.relative_to(templates_dir.parent)),
                "type": "template",
            })

    assets = {
        "components": components,
        "templates": templates,
        "apis": [],  # Would come from Registry in Phase 2
    }
    state.candidate_assets = assets

    await push_log(state, f"已拉取 {len(components)} 个组件、{len(templates)} 个模板")
    state.transition("done")
    await push_result(state, Stage.RETRIEVING_ASSETS, assets)
    await push_stage(state)


async def run_stage_3(state: TaskState, opencode: OpenCodeCLI) -> None:
    """Asset matching analysis."""
    await push_log(state, "正在匹配资产...")
    await push_stage(state, Stage.MATCHING_ASSETS)

    template = await load_prompt_template("stage3-match.md")
    prompt = fill_template(
        template,
        structured_requirement=json.dumps(state.structured_requirement, ensure_ascii=False, indent=2),
        candidate_assets=json.dumps(state.candidate_assets, ensure_ascii=False, indent=2),
    )

    if state.corrections:
        correction_text = "\n".join(
            f"- Correction {c['index']}: {c['opinion']}" for c in state.corrections
        )
        prompt += f"\n\n## Previous Corrections Applied\n{correction_text}\nPlease incorporate these corrections."

    output, err = await opencode.send_prompt(prompt, timeout=300)
    data = extract_json(output)
    if not data:
        raise ValueError("Failed to parse match output")

    state.match_result = data
    state.transition("done")
    await push_log(state, "资产匹配完成")
    await push_result(state, Stage.MATCHING_ASSETS, data)
    await push_stage(state)


async def run_stage_4(state: TaskState, opencode: OpenCodeCLI) -> None:
    """Implementation plan generation."""
    await push_log(state, "正在生成实施计划...")
    await push_stage(state, Stage.GENERATING_PLAN)

    constraints_path = RULES_DIR / "constraints.md"
    constraints = constraints_path.read_text(encoding="utf-8") if constraints_path.exists() else ""

    template = await load_prompt_template("stage4-plan.md")
    prompt = fill_template(
        template,
        confirmed_requirement=json.dumps(state.match_result, ensure_ascii=False, indent=2),
        confirmed_matches=json.dumps(state.match_result, ensure_ascii=False, indent=2),
        constraints=constraints,
    )

    if state.corrections:
        correction_text = "\n".join(
            f"- Correction {c['index']}: {c['opinion']}" for c in state.corrections
        )
        prompt += f"\n\n## Previous Corrections Applied\n{correction_text}\nPlease incorporate these corrections."

    output, err = await opencode.send_prompt(prompt, timeout=300)
    data = extract_json(output)
    if not data:
        raise ValueError("Failed to parse plan output")

    state.plan = data
    state.transition("done")
    await push_log(state, "实施计划生成完成")
    await push_result(state, Stage.GENERATING_PLAN, data)
    await push_stage(state)


async def run_stage_5(state: TaskState, opencode: OpenCodeCLI) -> None:
    """Task list generation."""
    await push_log(state, "正在生成任务清单...")
    await push_stage(state, Stage.GENERATING_TASKS)

    prompt = f"""Based on the confirmed implementation plan below, generate a detailed task list in Markdown format.
Each task must include: task ID, description, dependencies, acceptance criteria, files involved.

## Plan
{json.dumps(state.plan, ensure_ascii=False, indent=2)}

Generate tasks.md content:"""

    output, err = await opencode.send_prompt(prompt, timeout=300)
    state.tasks_markdown = output
    state.transition("done")
    await push_log(state, "任务清单生成完成")
    await push_result(state, Stage.GENERATING_TASKS, {"markdown": output})
    await push_stage(state)


async def process_correction(state: TaskState, opencode: OpenCodeCLI, correction: str, stage: Stage) -> None:
    """Handle user correction for the given stage."""
    state.add_correction(correction)
    await push_log(state, f"收到修正意见: {correction}")

    correction_map = {
        Stage.AWAITING_SPEC_REVIEW: (Stage.GENERATING_SPEC, run_stage_1),
        Stage.AWAITING_MATCH_REVIEW: (Stage.MATCHING_ASSETS, run_stage_3),
        Stage.AWAITING_PLAN_REVIEW: (Stage.GENERATING_PLAN, run_stage_4),
    }

    if stage in correction_map:
        target_stage, handler = correction_map[stage]
        state.transition("correct")
        await push_stage(state, target_stage)
        await handler(state, opencode)


# ─── REST Endpoints ───────────────────────────────────────────

@app.post("/api/tasks")
async def create_task(body: dict):
    """Submit a new agent task."""
    requirement = body.get("requirement", "")
    if not requirement or not requirement.strip():
        raise HTTPException(status_code=400, detail="Requirement is required")

    business_type = body.get("business_type", "")
    state = agent_state.create_task(requirement.strip(), business_type)

    # Start async pipeline
    asyncio.create_task(run_pipeline(state))

    return {"task_id": state.task_id}


@app.get("/api/tasks/{task_id}/state")
async def get_task_state(task_id: str):
    """Get current state of a task."""
    state = agent_state.get_task(task_id)
    if not state:
        raise HTTPException(status_code=404, detail="Task not found")

    return {
        "task_id": state.task_id,
        "stage": state.stage.value,
        "stage_history": state.stage_history,
        "structured_requirement": state.structured_requirement,
        "candidate_assets": state.candidate_assets,
        "match_result": state.match_result,
        "plan": state.plan,
        "tasks_markdown": state.tasks_markdown,
        "corrections": state.corrections,
        "error": state.error,
    }


# ─── WebSocket ─────────────────────────────────────────────────

@app.websocket("/ws/{task_id}")
async def websocket_endpoint(ws: WebSocket, task_id: str):
    state = agent_state.get_task(task_id)
    if not state:
        await ws.close(code=4004, reason="Task not found")
        return

    await ws_manager.connect(task_id, ws)

    # Push current snapshot on connect
    await ws.send_json({
        "type": "snapshot",
        "task_id": state.task_id,
        "stage": state.stage.value,
        "logs": state.logs[-20:],
    })

    try:
        while True:
            msg = await ws.receive_json()

            msg_type = msg.get("type", "")

            if msg_type == "confirm":
                await _handle_confirm(state, ws)

            elif msg_type == "reject":
                await _handle_reject(state, ws)

            elif msg_type == "correction":
                correction = msg.get("content", "")
                await _handle_correction(state, correction, ws)

    except WebSocketDisconnect:
        ws_manager.disconnect(task_id)


async def _handle_confirm(state: TaskState, ws: WebSocket) -> None:
    """User confirms current stage output."""
    review_stages = {
        Stage.AWAITING_SPEC_REVIEW,
        Stage.AWAITING_MATCH_REVIEW,
        Stage.AWAITING_PLAN_REVIEW,
        Stage.AWAITING_TASKS_REVIEW,
    }
    if state.stage not in review_stages:
        return

    state.transition("confirm")
    await push_stage(state)


async def _handle_reject(state: TaskState, ws: WebSocket) -> None:
    """User rejects current stage output."""
    reject_actions = {
        Stage.AWAITING_SPEC_REVIEW: "reject",     # → CANCELLED
        Stage.AWAITING_MATCH_REVIEW: "reject",    # → RETRIEVING_ASSETS
        Stage.AWAITING_PLAN_REVIEW: "reject",     # → MATCHING_ASSETS
    }
    if state.stage in reject_actions:
        state.transition(reject_actions[state.stage])
        if state.stage == Stage.CANCELLED:
            agent_state.release()
            await worktree_mgr.remove_worktree(state.task_id)
        await push_stage(state)


async def _handle_correction(state: TaskState, correction: str, ws: WebSocket) -> None:
    """User submits a correction."""
    correction_stages = {
        Stage.AWAITING_SPEC_REVIEW,
        Stage.AWAITING_MATCH_REVIEW,
        Stage.AWAITING_PLAN_REVIEW,
    }
    if state.stage not in correction_stages:
        return

    state.add_correction(correction)

    # Determine which stage to re-run
    stage_handlers = {
        Stage.AWAITING_SPEC_REVIEW: Stage.GENERATING_SPEC,
        Stage.AWAITING_MATCH_REVIEW: Stage.MATCHING_ASSETS,
        Stage.AWAITING_PLAN_REVIEW: Stage.GENERATING_PLAN,
    }
    state.stage = stage_handlers[state.stage]
    await push_stage(state)

    # Re-run the appropriate stage handler
    # (In a real implementation, the pipeline loop handles this)


# ─── Pipeline Runner ──────────────────────────────────────────

async def run_stage_1(state: TaskState, opencode: OpenCodeCLI) -> None:
    """Requirement structuring based on the Registry asset index."""
    await push_log(state, "Fetching common asset index...")
    await push_stage(state, Stage.GENERATING_SPEC)
    await push_log(state, f"Raw requirement: {state.requirement_raw}")

    asset_summary = await registry_client.get_common_asset_list()
    component_count = len(asset_summary.get("components", []))
    template_count = len(asset_summary.get("templates", []))
    await push_log(state, f"Asset index loaded: {component_count} components, {template_count} templates")

    template = await load_prompt_template("stage1-structure.md")
    prompt_body = fill_template(
        template,
        user_requirement=state.requirement_raw,
        business_type_hint=state.business_type or "auto",
        asset_summary=json.dumps(asset_summary, ensure_ascii=False, indent=2),
    )
    prompt = (
        "DO NOT use shell commands or tools. Do not read repository files.\n"
        "Use only the user requirement and Registry asset index provided in this prompt.\n"
        "This stage must produce requirement structure and candidate asset ids only; "
        "do not generate or modify template page code.\n\n"
        f"{prompt_body}"
    )

    if state.corrections:
        correction_text = "\n".join(
            f"- Correction {c['index']}: {c['opinion']}" for c in state.corrections
        )
        prompt += f"\n\n## Previous Corrections Applied\n{correction_text}"

    output, err = await opencode.send_prompt(prompt, timeout=300)
    if err:
        await push_log(state, f"codex stderr: {err}", "warn")

    await push_log(state, "Codex requirement analysis completed; parsing result...")

    data = extract_json(output)
    if not data:
        await push_log(state, f"Codex raw output (first 500 chars): {output[:500]}")
        await push_error(state, "Failed to parse OpenCode output")
        raise ValueError("Failed to parse OpenCode output")

    state.structured_requirement = data
    state.transition("done")
    await push_log(state, "Requirement structuring completed")
    await push_result(state, Stage.GENERATING_SPEC, data)
    await push_stage(state)


async def run_stage_2(state: TaskState) -> None:
    """Retrieve selected asset details and business APIs from Registry."""
    await push_log(state, "Fetching selected asset details...")
    await push_stage(state, Stage.RETRIEVING_ASSETS)

    structured = state.structured_requirement or {}
    business_type = structured.get("business_type") or state.business_type or "EFICC"
    asset_ids = _collect_candidate_asset_ids(structured)

    if not asset_ids and business_type == "EFICC":
        asset_ids = [
            "eficc-buy-order-panel",
            "eficc-kline-market-chart",
            "eficc-trade-market-layout",
        ]

    asset_details = await registry_client.get_asset_details(asset_ids)
    business_apis = await registry_client.get_business_apis(business_type)
    assets = {
        "source": "mock-registry-api",
        "business_type": business_apis["business_type"],
        "selected_asset_ids": asset_ids,
        "asset_details": asset_details,
        "business_apis": business_apis,
    }
    state.candidate_assets = assets

    await push_log(
        state,
        (
            "Asset details loaded: "
            f"{len(asset_details.get('components', []))} components, "
            f"{len(asset_details.get('templates', []))} templates, "
            f"{len(business_apis.get('apis', []))} APIs"
        ),
    )
    state.transition("done")
    await push_result(state, Stage.RETRIEVING_ASSETS, assets)
    await push_stage(state)


async def _run_stage_with_review(
    state: TaskState,
    opencode: OpenCodeCLI,
    handler,
    review_stage: Stage,
    retry_stage: Stage,
) -> None:
    """Run a stage handler, wait for review, and retry on correction."""
    while True:
        await push_log(state, "等待可用资源...")
        await agent_state.acquire()
        try:
            await handler(state, opencode)
        finally:
            agent_state.release()

        # Wait for user decision (confirm / reject / correct)
        while state.stage == review_stage:
            await asyncio.sleep(0.5)

        # User confirmed or rejected → exit loop
        if state.stage != retry_stage:
            return

        # User submitted a correction → loop back and re-run
        await push_log(state, f"收到修正意见，重新执行 {retry_stage.value}...")


async def run_pipeline(state: TaskState) -> None:
    """Main pipeline orchestrator for Phase 1."""
    opencode: Optional[OpenCodeCLI] = None

    try:
        # Stage 0: Init
        await run_stage_0(state)

        # Start OpenCode (validates codex CLI availability)
        opencode = OpenCodeCLI(SRC_DIR, SYSTEM_PROMPT, RULES_DIR)
        await opencode.start()

        # Stage 1: Requirement structuring (with correction loop)
        await _run_stage_with_review(
            state, opencode, run_stage_1,
            Stage.AWAITING_SPEC_REVIEW, Stage.GENERATING_SPEC,
        )

        if state.stage == Stage.CANCELLED:
            return

        # Stage 2: Asset retrieval (no codex)
        await run_stage_2(state)

        # Stage 3: Asset matching (with correction loop)
        await _run_stage_with_review(
            state, opencode, run_stage_3,
            Stage.AWAITING_MATCH_REVIEW, Stage.MATCHING_ASSETS,
        )

        if state.stage == Stage.RETRIEVING_ASSETS:
            return

        # Stage 4: Plan generation (with correction loop)
        await _run_stage_with_review(
            state, opencode, run_stage_4,
            Stage.AWAITING_PLAN_REVIEW, Stage.GENERATING_PLAN,
        )

        # Stage 5: Task generation
        await push_log(state, "等待可用资源...")
        await agent_state.acquire()
        try:
            await run_stage_5(state, opencode)
        finally:
            agent_state.release()

        while state.stage == Stage.AWAITING_TASKS_REVIEW:
            await asyncio.sleep(0.5)

        if state.stage == Stage.COMPLETED:
            await push_stage(state, Stage.COMPLETED)
            await push_log(state, "Phase 1 完成！")

    except Exception as e:
        await push_error(state, str(e))
        state.stage = Stage.BLOCKED
        await push_stage(state)

    finally:
        if opencode:
            await opencode.stop()
        # Ensure semaphore is released even on unexpected errors
        try:
            agent_state.release()
        except ValueError:
            pass


# ─── Startup ──────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
