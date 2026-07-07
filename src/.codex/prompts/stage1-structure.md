# Stage 1: Requirement Structuring Prompt

## Context

You are in the project worktree. The following context files are loaded automatically:
- `.codex/context/components.md` — all existing components
- `.codex/context/templates.md` — all existing templates
- `.codex/context/apis.md` — available API endpoints
- `.codex/context/conventions.md` — coding conventions

**IMPORTANT: Do NOT use shell commands or tools to read files. All context is already provided below. Just analyze and output the JSON directly.**

## Task

Analyze the following user requirement and produce a structured JSON output. Scan the available components, templates, and APIs to determine what already exists versus what needs to be created.

## User Requirement

{{user_requirement}}

## Instructions

1. Parse the requirement to understand the core features being requested
2. Scan existing components to identify potential reuse candidates
3. Scan existing templates to identify layout matches
4. Identify which APIs are needed (from context/apis.md)
5. Produce the structured JSON output

## Output Schema

<<<JSON_START>>>
{
  "business_type": "EFICC | 道合 | 通用",
  "required_components": [
    {
      "name": "string — kebab-case component name",
      "purpose": "string — what this component does",
      "existing_candidates": ["string — names of existing components that could be reused"],
      "reuse_possible": true,
      "reason": "string — why reuse is or isn't possible"
    }
  ],
  "required_templates": [
    {
      "name": "string — kebab-case template name",
      "purpose": "string — what page layout this template provides",
      "existing_candidates": ["string — names of existing templates"],
      "suggested_layout": "string — brief layout description"
    }
  ],
  "required_apis": [
    {
      "endpoint": "string — API path",
      "method": "GET | POST | PUT | DELETE",
      "purpose": "string — what data this API provides"
    }
  ],
  "ui_elements": ["string — UI elements needed (e.g., 'K线图表', '买卖按钮', '价格输入框')"],
  "confidence": 0.85,
  "analysis": "string — detailed analysis explaining the reasoning behind each decision"
}
<<<JSON_END>>>

## Important

- `confidence` must be a number between 0 and 1 (0.0 = completely uncertain, 1.0 = highly confident)
- If confidence < 0.7, explain why in the `analysis` field — this will trigger a warning for the user
- Be specific in the `existing_candidates` field — use exact component names from context/components.md
- If no existing candidate exists, set `existing_candidates` to `[]` and `reuse_possible` to `false`
