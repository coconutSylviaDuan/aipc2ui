# Stage 3: Asset Matching Prompt

## Context

You have:
- The confirmed structured requirement from Stage 1
- The candidate assets retrieved from the Registry (or local mock)

## Task

For each required component, template, and API in the structured requirement, evaluate all candidates and score them across 5 dimensions. Produce a matching result JSON.

## Structured Requirement (from Stage 1)

{{structured_requirement}}

## Candidate Assets (from Stage 2)

{{candidate_assets}}

## Instructions

1. For each item in the structured requirement, find the best matching candidate
2. Score each candidate across all 5 dimensions (0-100)
3. Identify gaps where no suitable candidate exists
4. Produce a recommendation summary
5. Follow the scoring guide at `rules/scoring-guide.md`

## Output Schema

<<<JSON_START>>>
{
  "matched_components": [
    {
      "requirement_name": "string — from structured_requirement",
      "candidate_name": "string — name of the candidate asset",
      "scores": {
        "function": 85,
        "interface": 75,
        "ui": 80,
        "extend": 70,
        "risk": 85
      },
      "total": 79,
      "decision": "use | extend | create | skip",
      "modifications_needed": ["string — specific changes required"]
    }
  ],
  "matched_templates": [
    {
      "requirement_name": "string",
      "candidate_name": "string",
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
      "endpoint": "string",
      "method": "GET | POST | PUT | DELETE",
      "status": "available | missing",
      "mock_required": false
    }
  ],
  "gaps": [
    {
      "type": "component | template | api",
      "requirement_name": "string — what's needed",
      "description": "string — what's missing",
      "severity": "high | medium | low",
      "suggestion": "string — recommended approach to fill the gap"
    }
  ],
  "recommendation": "string — executive summary of the matching analysis"
}
<<<JSON_END>>>

## Important

- Total score is the rounded average of all 5 dimension scores
- `decision` follows the matrix: 80+ = "use", 60-79 = "extend", 40-59 = "create", <40 = "skip"
- Gaps with `severity: "high"` mean no candidate exists at all — user attention required
- If a candidate_best match has scores all at 0, it means no evaluation was possible
