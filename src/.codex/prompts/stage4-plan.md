# Stage 4: Implementation Plan Prompt

## Context

You have:
- The confirmed structured requirement from Stage 1
- The confirmed asset matches from Stage 3
- The project conventions and constraints

## Task

Generate a detailed, executable implementation plan. This plan will be reviewed by the user before any code is written. Include risk analysis and pre-flight checks.

## Confirmed Requirement

{{confirmed_requirement}}

## Confirmed Matches

{{confirmed_matches}}

## Constraints

{{constraints}}

## Instructions

1. Review the confirmed requirement and matches
2. Plan the implementation steps in dependency order
3. Identify files to create, modify, and dependencies to install
4. Assess risks for each step and provide mitigation strategies
5. List pre-checks that must be verified before implementation
6. Estimate effort for each step
7. Follow constraints strictly — do not plan modifications to prohibited files
8. Write all user-facing text values in Simplified Chinese, including `overview`, step `action`, step `details`, risk `description`, risk `mitigation`, risk `fallback`, pre-check `item`, `how_to_verify`, and effort descriptions. Keep file paths, component names, package names, commands, and enum values unchanged.

## Output Schema

<<<JSON_START>>>
{
  "overview": "string — one paragraph summary of the implementation approach",
  "development_steps": [
    {
      "step": 1,
      "action": "string — what to do in this step",
      "details": "string — specific implementation notes",
      "files_to_create": ["string — new file paths relative to src/"],
      "files_to_modify": ["string — existing file paths relative to src/"],
      "dependencies_to_add": ["string — npm package names"],
      "estimated_hours": 1.5
    }
  ],
  "files_to_create": ["string — all new files across all steps"],
  "files_to_modify": ["string — all modified files across all steps"],
  "dependencies": ["string — all new npm dependencies across all steps"],
  "risks": [
    {
      "level": "high | medium | low",
      "step": 1,
      "description": "string — what could go wrong",
      "mitigation": "string — how to prevent or reduce the risk",
      "fallback": "string — what to do if the risk materializes"
    }
  ],
  "pre_checks": [
    {
      "item": "string — thing to verify before starting",
      "how_to_verify": "string — how to check it"
    }
  ],
  "estimated_effort": "string — total estimated effort (e.g., '5.5 hours')"
}
<<<JSON_END>>>

## Important

- Steps must be ordered by dependency (step 2 cannot depend on step 3's output)
- Each step's `files_to_create` and `files_to_modify` must use paths relative to `src/`
- Risk `level` is the impact × likelihood assessment
- `pre_checks` should catch environment issues before they block implementation
- Do NOT include steps that modify `src/components/layout/`, `App.tsx` routes, or database schemas
- The JSON field names must remain in English, but natural-language field values must be Simplified Chinese.
