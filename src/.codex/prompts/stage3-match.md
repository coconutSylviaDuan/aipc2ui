# Stage 3: Asset Matching Prompt

## Context

You have:
- The confirmed structured requirement from Stage 1.
- Registry detail payload from Stage 2, including selected component/template details and all business APIs for the detected business type.

Do not read repository files. Do not generate or modify page code. This stage is asset matching analysis only.

## Structured Requirement

{{structured_requirement}}

## Registry Detail Payload

{{candidate_assets}}

## Task

Evaluate whether the pulled assets satisfy the structured requirement. Decide whether each component/template/API capability should be used, extended, created, or skipped. Produce a matching result JSON.

## Instructions

1. Match required components against `asset_details.components`.
2. Match required templates against `asset_details.templates`.
3. Match Stage 1 `required_api_capabilities` semantically against `business_apis.apis` and component `api_dependencies`.
4. Output concrete API assets only in this stage: `api_id`, `endpoint`, `method`, and availability status.
5. Score each component/template across function, interface, UI, extendability, and risk.
6. Identify gaps only when Registry detail payload cannot cover the requirement.
7. The recommendation must describe the intended implementation path, but must not contain generated page code.
8. Write all user-facing text values in Simplified Chinese, including `modifications_needed`, gap `description`, gap `suggestion`, API `capability`, and `recommendation`. Keep asset ids, component names, API endpoints, enum values, and file paths unchanged.

## Output Schema

<<<JSON_START>>>
{
  "matched_components": [
    {
      "requirement_name": "string",
      "candidate_name": "string",
      "candidate_asset_id": "string",
      "scores": {
        "function": 85,
        "interface": 75,
        "ui": 80,
        "extend": 70,
        "risk": 85
      },
      "total": 79,
      "decision": "use | extend | create | skip",
      "modifications_needed": ["string"]
    }
  ],
  "matched_templates": [
    {
      "requirement_name": "string",
      "candidate_name": "string",
      "candidate_asset_id": "string",
      "scores": {
        "function": 0,
        "interface": 0,
        "ui": 0,
        "extend": 0,
        "risk": 0
      },
      "total": 0,
      "decision": "use | extend | create | skip",
      "modifications_needed": []
    }
  ],
  "matched_apis": [
    {
      "capability": "string",
      "api_id": "string",
      "endpoint": "string",
      "method": "GET | POST | PUT | DELETE",
      "status": "available | missing",
      "mock_required": false
    }
  ],
  "gaps": [
    {
      "type": "component | template | api",
      "requirement_name": "string",
      "description": "string",
      "severity": "high | medium | low",
      "suggestion": "string"
    }
  ],
  "recommendation": "string"
}
<<<JSON_END>>>

## Important

- Total score is the rounded average of all 5 dimension scores.
- `decision` follows the matrix: 80+ = `use`, 60-79 = `extend`, 40-59 = `create`, below 40 = `skip`.
- If an asset is already suitable and only needs composition/wiring, use `decision: "use"`.
- If Stage 1 requires `available cash query`, match it to an available business API such as `api-available-cash` when present.
- The JSON field names must remain in English, but natural-language field values must be Simplified Chinese.
