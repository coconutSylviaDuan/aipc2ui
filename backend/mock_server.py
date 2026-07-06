"""
Mock Agent Engine API server for frontend development.
Simulates the full Phase 1 pipeline without OpenCode CLI.
"""

import asyncio
import json
import uuid
import time
import random
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

STAGES = [
    "INIT", "GENERATING_SPEC", "AWAITING_SPEC_REVIEW",
    "RETRIEVING_ASSETS", "MATCHING_ASSETS",
    "AWAITING_MATCH_REVIEW", "GENERATING_PLAN",
    "AWAITING_PLAN_REVIEW", "GENERATING_TASKS",
    "AWAITING_TASKS_REVIEW", "COMPLETED",
]

connections: dict[str, WebSocket] = {}
tasks: dict[str, dict] = {}

# ─── Mock data ────────────────────────────────────────────────

MOCK_STRUCTURED_REQUIREMENT = {
    "business_type": "EFICC",
    "required_components": [
        {
            "name": "kline-chart",
            "purpose": "K线图展示组件，支持OHLC数据渲染、缩放、技术指标叠加",
            "existing_candidates": ["ChartBar"],
            "reuse_possible": False,
            "reason": "ChartBar 是通用柱状图，不支持K线OHLC数据格式和交互"
        },
        {
            "name": "quote-panel",
            "purpose": "实时报价面板，显示当前价格、涨跌幅、买卖盘口",
            "existing_candidates": [],
            "reuse_possible": False,
            "reason": "无现有报价组件"
        },
        {
            "name": "trade-form",
            "purpose": "买卖委托表单，包含股票代码输入、价格/数量输入、提交按钮",
            "existing_candidates": [],
            "reuse_possible": False,
            "reason": "无现有交易表单组件"
        }
    ],
    "required_templates": [
        {
            "name": "stock-detail-page",
            "purpose": "股票详情页布局：左侧K线图 + 右上报价面板 + 右下交易表单",
            "existing_candidates": [],
            "suggested_layout": "12列网格，左8列(K线) + 右4列(报价+交易)。参考现有 AIStudio 页面的 flex 布局模式"
        }
    ],
    "required_apis": [
        {"endpoint": "/api/market/kline", "method": "GET", "purpose": "获取K线历史数据"},
        {"endpoint": "/api/market/quote", "method": "GET", "purpose": "获取实时报价"},
        {"endpoint": "/api/trade/stockInfo", "method": "GET", "purpose": "获取股票基本信息"},
        {"endpoint": "/api/trade/entrustSubmit", "method": "POST", "purpose": "提交委托订单"}
    ],
    "ui_elements": ["K线图表", "报价面板", "买入/卖出切换", "价格输入框", "数量输入框", "提交按钮"],
    "confidence": 0.85,
    "analysis": "用户需求明确要求创建股票详情页，包含K线和报价功能。扫描现有组件发现 ChartBar 可用于图表类展示但不支持K线特定交互；无现有报价和交易表单组件可复用。建议新建 kline-chart、quote-panel、trade-form 三个组件，使用 stock-detail-page 模板进行组合。API 层面需要对接行情和交易两个域的接口。"
}

MOCK_MATCH_RESULT = {
    "matched_components": [
        {
            "requirement_name": "kline-chart", "candidate_name": "ChartBar",
            "scores": {"function": 30, "interface": 10, "ui": 70, "extend": 40, "risk": 80},
            "total": 46, "decision": "skip",
            "modifications_needed": ["ChartBar 是通用柱状图，与K线OHLC渲染完全不同，不建议基于它扩展"]
        },
        {
            "requirement_name": "quote-panel", "candidate_name": "none",
            "scores": {"function": 0, "interface": 0, "ui": 0, "extend": 0, "risk": 0},
            "total": 0, "decision": "create",
            "modifications_needed": ["项目中无报价相关组件，需从零创建"]
        },
        {
            "requirement_name": "trade-form", "candidate_name": "none",
            "scores": {"function": 0, "interface": 0, "ui": 0, "extend": 0, "risk": 0},
            "total": 0, "decision": "create",
            "modifications_needed": ["项目中无交易表单组件，需从零创建"]
        }
    ],
    "matched_templates": [],
    "matched_apis": [
        {"endpoint": "/api/market/kline", "method": "GET", "status": "missing", "mock_required": True},
        {"endpoint": "/api/market/quote", "method": "GET", "status": "missing", "mock_required": True},
        {"endpoint": "/api/trade/stockInfo", "method": "GET", "status": "missing", "mock_required": True},
        {"endpoint": "/api/trade/entrustSubmit", "method": "POST", "status": "missing", "mock_required": True}
    ],
    "gaps": [
        {
            "type": "component", "requirement_name": "kline-chart",
            "description": "项目中有 ChartBar（通用柱状图）和 WorkflowCanvas（画布），但都不支持K线OHLC渲染、缩放、技术指标叠加",
            "severity": "high",
            "suggestion": "新建 KlineChart 组件，使用 lightweight-charts 或 echarts 的 K线图实现"
        },
        {
            "type": "component", "requirement_name": "quote-panel",
            "description": "项目中无任何实时报价面板组件",
            "severity": "high",
            "suggestion": "新建 QuotePanel 组件，展示实时价格、涨跌幅、五档买卖盘口"
        },
        {
            "type": "component", "requirement_name": "trade-form",
            "description": "项目中无交易委托表单组件。AIStudio 的 PromptEditor 硬编码了买入卖出模块的逻辑描述，可参考其校验规则",
            "severity": "high",
            "suggestion": "新建 TradeForm 组件，参考 PromptEditor 中的校验规则描述"
        },
        {
            "type": "api", "requirement_name": "/api/market/kline",
            "description": "API 契约已定义在 context/apis.md 中，但接口尚未实现",
            "severity": "medium",
            "suggestion": "先生成 mock 数据，待后端接口就绪后切换"
        }
    ],
    "recommendation": "项目中现有组件无法直接匹配任何需求。建议全部从零创建：KlineChart、QuotePanel、TradeForm 三个新组件，组合为股票详情页。API 层全部使用 mock 数据。参考现有 ChartBar 的图表组件模式、PromptEditor 中的业务校验逻辑。"
}

MOCK_PLAN = {
    "overview": "需求中的 K线图、报价面板、交易表单在项目中均无匹配组件，需全部从零创建。新建 3 个 widget 组件并组合为股票详情页。预计总工时 7 小时。",
    "development_steps": [
        {
            "step": 1, "action": "创建 KlineChart 组件",
            "details": "支持 OHLC 数据格式、缩放拖拽、MA5/MA10/MA20 均线叠加、涨跌幅颜色标识。参考 ChartBar 的图表容器结构。",
            "files_to_create": ["src/components/widgets/KlineChart.tsx"],
            "files_to_modify": [],
            "dependencies_to_add": ["lightweight-charts"],
            "estimated_hours": 2.5
        },
        {
            "step": 2, "action": "创建 QuotePanel 报价面板组件",
            "details": "展示当前价/涨跌幅/涨跌额、五档买卖盘口（价格+数量）、开盘价/最高/最低/昨收。数据从 mock API 获取。",
            "files_to_create": ["src/components/widgets/QuotePanel.tsx"],
            "files_to_modify": [],
            "dependencies_to_add": [],
            "estimated_hours": 2.0
        },
        {
            "step": 3, "action": "创建 TradeForm 交易表单组件",
            "details": "买入/卖出 Tab 切换、股票代码输入（6位）+ 名称自动回显、价格输入（涨跌停校验）、数量输入（1/3/5/10成快捷按钮）、最大可委托提示、提交按钮（非法条件置灰）。校验规则参考 PromptEditor 中已有的业务描述。",
            "files_to_create": ["src/components/widgets/TradeForm.tsx"],
            "files_to_modify": [],
            "dependencies_to_add": [],
            "estimated_hours": 1.5
        },
        {
            "step": 4, "action": "创建股票详情页组合三个组件",
            "details": "12列网格：左8列放 KlineChart，右4列上方 QuotePanel 下方 TradeForm。添加 mock 数据层（src/services/mockData.ts）。",
            "files_to_create": ["src/pages/stock/StockDetail.tsx", "src/services/mockData.ts"],
            "files_to_modify": [],
            "dependencies_to_add": [],
            "estimated_hours": 1.0
        }
    ],
    "files_to_create": [
        "src/components/widgets/KlineChart.tsx",
        "src/components/widgets/QuotePanel.tsx",
        "src/components/widgets/TradeForm.tsx",
        "src/pages/stock/StockDetail.tsx",
        "src/services/mockData.ts"
    ],
    "files_to_modify": [],
    "dependencies": ["lightweight-charts"],
    "risks": [
        {
            "level": "high", "step": 1,
            "description": "lightweight-charts 体积较大（~200KB），可能影响首屏加载",
            "mitigation": "动态 import 按需加载，股票详情页才加载图表库",
            "fallback": "降级为 Canvas 原生绑制簡版K线"
        },
        {
            "level": "high", "step": 2,
            "description": "所有 API 都是 mock 数据，后端就绪后需要大量接口适配工作",
            "mitigation": "mock 数据接口格式与 context/apis.md 中的契约保持一致",
            "fallback": "后端就绪后逐接口替换 mock 调用"
        },
        {
            "level": "medium", "step": 3,
            "description": "交易校验规则复杂（涨跌停、整数倍、持仓限制），容易遗漏",
            "mitigation": "将校验逻辑抽到独立的 src/utils/tradeValidation.ts 便于测试",
            "fallback": "保守校验，宁可阻止可疑交易也不放过"
        }
    ],
    "pre_checks": [
        {"item": "确认 lightweight-charts 兼容 React 18", "how_to_verify": "查看 lightweight-charts 文档或 npm 页面"},
        {"item": "确认 ChartBar 可被参考但不被修改", "how_to_verify": "阅读 ChartBar.tsx 源码了解图表组件模式"},
        {"item": "确认现有路由和 Layout 组件不被修改", "how_to_verify": "新页面不加到 App.tsx 路由中，先在 AIStudio 中以独立 tab 预览"}
    ],
    "estimated_effort": "7 hours"
}

MOCK_TASKS_MARKDOWN = """# 任务清单

## 1. 创建 KlineChart 组件

- **任务ID**: TASK-001
- **描述**: 新建 KlineChart.tsx，实现 OHLC 蜡烛图渲染、缩放拖拽、MA 均线叠加
- **依赖**: 安装 lightweight-charts
- **验收标准**:
  - 正确渲染 OHLC 蜡烛图（红涨绿跌配色）
  - 支持鼠标缩放和拖拽
  - MA5/MA10/MA20 三条均线正确显示
  - 数据格式兼容 context/apis.md 中定义的 /api/market/kline 返回值
- **涉及文件**: `src/components/widgets/KlineChart.tsx`
- **参考**: ChartBar.tsx（图表容器模式）

## 2. 创建 QuotePanel 组件

- **任务ID**: TASK-002
- **描述**: 新建 QuotePanel.tsx，展示实时报价和五档盘口
- **依赖**: mock 数据（TASK-004 提供）
- **验收标准**:
  - 显示当前价、涨跌幅（红涨绿跌）、涨跌额
  - 五档买卖盘口（价格 + 数量，左买右卖）
  - 显示开盘价/最高/最低/昨收
- **涉及文件**: `src/components/widgets/QuotePanel.tsx`

## 3. 创建 TradeForm 组件

- **任务ID**: TASK-003
- **描述**: 新建 TradeForm.tsx，实现买入卖出委托表单
- **依赖**: mock 数据（TASK-004 提供）
- **验收标准**:
  - 买入/卖出 Tab 切换（买入红色、卖出绿色）
  - 6位代码输入后调用 /api/trade/stockInfo 回显名称和价格
  - 价格在校验（跌停-涨停区间），不合法标红提示
  - 数量输入 + 1/3/5/10成快捷按钮
  - 最大可委托提示（资金不足标红）
  - 提交按钮在合法条件满足前置灰
- **涉及文件**: `src/components/widgets/TradeForm.tsx`
- **参考**: PromptEditor.tsx 中的业务校验逻辑描述

## 4. 创建 Mock 数据 + 股票详情页

- **任务ID**: TASK-004
- **描述**: 创建 mockData.ts 模拟 API 数据，创建 StockDetail.tsx 组合三个组件
- **依赖**: TASK-001, TASK-002, TASK-003
- **验收标准**:
  - mockData.ts 提供 K线、报价、股票信息、委托提交的 mock 数据
  - StockDetail 12列网格布局：左8列 KlineChart，右4列 QuotePanel + TradeForm
  - 数据通过 props 从 mockData 传入，预留真实 API 切换接口
- **涉及文件**: `src/services/mockData.ts`, `src/pages/stock/StockDetail.tsx`
"""


async def send_event(task_id: str, event_type: str, payload: dict):
    ws = connections.get(task_id)
    if ws:
        try:
            await ws.send_json({"type": event_type, **payload})
        except Exception:
            connections.pop(task_id, None)


async def simulate_pipeline(task_id: str):
    """Simulate the agent pipeline with mock data."""
    task = tasks[task_id]

    # Stage 0: Init
    await send_event(task_id, "log", {"content": "任务已受理，正在初始化工作区...", "level": "info", "timestamp": time.time()})
    await asyncio.sleep(1)
    await send_event(task_id, "log", {"content": "工作区已就绪", "level": "info", "timestamp": time.time()})
    task["stage"] = "GENERATING_SPEC"
    await send_event(task_id, "stage_change", {"stage": "GENERATING_SPEC", "timestamp": time.time()})

    # Stage 1: Generate spec
    await send_event(task_id, "log", {"content": "正在分析需求...扫描 src/components/ 识别已有组件...", "level": "info", "timestamp": time.time()})
    await asyncio.sleep(2)
    await send_event(task_id, "log", {"content": "需求结构化完成", "level": "info", "timestamp": time.time()})
    task["stage"] = "AWAITING_SPEC_REVIEW"
    task["structured_requirement"] = MOCK_STRUCTURED_REQUIREMENT
    await send_event(task_id, "result", {"stage": "GENERATING_SPEC", "data": MOCK_STRUCTURED_REQUIREMENT})
    await send_event(task_id, "stage_change", {"stage": "AWAITING_SPEC_REVIEW", "timestamp": time.time()})


@app.post("/api/tasks")
async def create_task(body: dict):
    requirement = body.get("requirement", "")
    if not requirement.strip():
        return {"error": "Requirement is required"}, 400

    task_id = f"task-{uuid.uuid4().hex[:8]}"
    tasks[task_id] = {
        "task_id": task_id,
        "stage": "INIT",
        "stage_history": [],
        "structured_requirement": None,
        "match_result": None,
        "plan": None,
        "tasks_markdown": "",
        "corrections": [],
        "error": None,
    }
    asyncio.create_task(simulate_pipeline(task_id))
    return {"task_id": task_id}


@app.get("/api/tasks/{task_id}/state")
async def get_task_state(task_id: str):
    task = tasks.get(task_id)
    if not task:
        return {"error": "Task not found"}, 404
    return task


@app.websocket("/ws/{task_id}")
async def ws_endpoint(ws: WebSocket, task_id: str):
    task = tasks.get(task_id)
    if not task:
        await ws.close(code=4004, reason="Task not found")
        return

    await ws.accept()
    connections[task_id] = ws

    await ws.send_json({
        "type": "snapshot",
        "task_id": task_id,
        "stage": task["stage"],
        "logs": [],
    })

    try:
        while True:
            msg = await ws.receive_json()
            msg_type = msg.get("type", "")

            if msg_type == "confirm":
                current_stage = task["stage"]

                if current_stage == "AWAITING_SPEC_REVIEW":
                    task["stage"] = "RETRIEVING_ASSETS"
                    await send_event(task_id, "stage_change", {"stage": "RETRIEVING_ASSETS", "timestamp": time.time()})
                    await send_event(task_id, "log", {"content": "正在拉取资产...", "level": "info", "timestamp": time.time()})
                    await asyncio.sleep(1.5)
                    await send_event(task_id, "log", {"content": "已拉取 15 个组件、8 个模板、12 个接口", "level": "info", "timestamp": time.time()})

                    task["stage"] = "MATCHING_ASSETS"
                    await send_event(task_id, "stage_change", {"stage": "MATCHING_ASSETS", "timestamp": time.time()})
                    await send_event(task_id, "log", {"content": "正在匹配资产...分析5个维度...", "level": "info", "timestamp": time.time()})
                    await asyncio.sleep(2)
                    await send_event(task_id, "log", {"content": "资产匹配完成", "level": "info", "timestamp": time.time()})
                    task["match_result"] = MOCK_MATCH_RESULT
                    task["stage"] = "AWAITING_MATCH_REVIEW"
                    await send_event(task_id, "result", {"stage": "MATCHING_ASSETS", "data": MOCK_MATCH_RESULT})
                    await send_event(task_id, "stage_change", {"stage": "AWAITING_MATCH_REVIEW", "timestamp": time.time()})

                elif current_stage == "AWAITING_MATCH_REVIEW":
                    task["stage"] = "GENERATING_PLAN"
                    await send_event(task_id, "stage_change", {"stage": "GENERATING_PLAN", "timestamp": time.time()})
                    await send_event(task_id, "log", {"content": "正在生成实施计划...", "level": "info", "timestamp": time.time()})
                    await asyncio.sleep(2)
                    await send_event(task_id, "log", {"content": "实施计划生成完成", "level": "info", "timestamp": time.time()})
                    task["plan"] = MOCK_PLAN
                    task["stage"] = "AWAITING_PLAN_REVIEW"
                    await send_event(task_id, "result", {"stage": "GENERATING_PLAN", "data": MOCK_PLAN})
                    await send_event(task_id, "stage_change", {"stage": "AWAITING_PLAN_REVIEW", "timestamp": time.time()})

                elif current_stage == "AWAITING_PLAN_REVIEW":
                    task["stage"] = "GENERATING_TASKS"
                    await send_event(task_id, "stage_change", {"stage": "GENERATING_TASKS", "timestamp": time.time()})
                    await send_event(task_id, "log", {"content": "正在生成任务清单...", "level": "info", "timestamp": time.time()})
                    await asyncio.sleep(1.5)
                    task["tasks_markdown"] = MOCK_TASKS_MARKDOWN
                    task["stage"] = "AWAITING_TASKS_REVIEW"
                    await send_event(task_id, "result", {"stage": "GENERATING_TASKS", "data": {"markdown": MOCK_TASKS_MARKDOWN}})
                    await send_event(task_id, "stage_change", {"stage": "AWAITING_TASKS_REVIEW", "timestamp": time.time()})

                elif current_stage == "AWAITING_TASKS_REVIEW":
                    task["stage"] = "COMPLETED"
                    await send_event(task_id, "stage_change", {"stage": "COMPLETED", "timestamp": time.time()})
                    await send_event(task_id, "log", {"content": "Phase 1 完成! 所有工件已生成", "level": "info", "timestamp": time.time()})

            elif msg_type == "correction":
                correction = msg.get("content", "")
                current_stage = task["stage"]
                task.setdefault("corrections", []).append({
                    "index": len(task["corrections"]) + 1,
                    "opinion": correction,
                    "timestamp": time.time(),
                })
                await send_event(task_id, "log", {"content": f"收到修正意见: {correction}", "level": "info", "timestamp": time.time()})

                # Simulate regeneration
                await asyncio.sleep(1.5)
                if current_stage == "AWAITING_SPEC_REVIEW":
                    modified = dict(MOCK_STRUCTURED_REQUIREMENT)
                    modified["confidence"] = max(0.5, modified["confidence"] - 0.05)
                    modified["analysis"] = f"基于用户修正'{correction}'重新分析。" + modified["analysis"]
                    task["structured_requirement"] = modified
                    await send_event(task_id, "result", {"stage": "GENERATING_SPEC", "data": modified})
                await send_event(task_id, "stage_change", {"stage": current_stage, "timestamp": time.time()})

    except WebSocketDisconnect:
        connections.pop(task_id, None)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
