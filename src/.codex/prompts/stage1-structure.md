# Stage 1: Requirement Structuring Prompt

## Input

Business type hint: {{business_type_hint}}

User requirement:

{{user_requirement}}

Registry common asset index:

{{asset_summary}}

## Task

Analyze the user requirement and the Registry common asset index. Determine the business type first, then select only the likely component/template asset ids and API capability requirements needed for the requirement.

Do not read repository files. Do not generate or modify page code. This stage is only for requirement structuring and candidate selection.

## Instructions

1. Determine `business_type` from the requirement and hint. For "EFICC 场景下的沪深 300 行情交易模板页面", use `EFICC`.
2. Match required UI capabilities against the Registry asset index.
3. For each reusable component/template, include exact Registry ids in `candidate_asset_ids`.
4. List required API capabilities by business purpose only. Do not choose concrete API ids, endpoints, or methods in this stage.
5. If the requirement asks to reuse existing assets, prefer `reuse_possible: true` when a Registry candidate covers the scope.
6. Write all user-facing text values in Simplified Chinese, including `purpose`, `reason`, `suggested_layout`, `capability`, `data_needed`, `ui_elements`, and `analysis`. Keep asset ids, component names, API ids, enum values, and file paths unchanged.
7. Return JSON only between the markers.

## Output Schema

<<<JSON_START>>>
{
  "business_type": "EFICC | Daohe | General",
  "required_components": [
    {
      "name": "string",
      "purpose": "string",
      "existing_candidates": ["string"],
      "candidate_asset_ids": ["string"],
      "reuse_possible": true,
      "reason": "string"
    }
  ],
  "required_templates": [
    {
      "name": "string",
      "purpose": "string",
      "existing_candidates": ["string"],
      "candidate_asset_ids": ["string"],
      "suggested_layout": "string"
    }
  ],
  "required_api_capabilities": [
    {
      "capability": "string",
      "purpose": "string",
      "required_by": ["component or template name"],
      "data_needed": ["string"]
    }
  ],
  "candidate_asset_ids": ["string"],
  "ui_elements": ["string"],
  "confidence": 0.85,
  "analysis": "string"
}
<<<JSON_END>>>

## Important

- `candidate_asset_ids` must contain only ids from the Registry common asset index.
- Include the selected ids at both item level and top level for downstream detail retrieval.
- Do not output concrete API endpoints in Stage 1. Stage 3 will match capabilities to `business_apis.apis`.
- For the buy order panel, represent available funds as an API capability such as `available cash query`, not as a fixed endpoint.
- `confidence` must be between 0 and 1.
- If confidence is below 0.7, explain what information is missing.
- The JSON field names must remain in English, but natural-language field values must be Simplified Chinese.
