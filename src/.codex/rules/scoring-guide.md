# Asset Matching Scoring Guide

Used in Stage 3 (Asset Matching Analysis). OpenCode scores each candidate asset across 5 dimensions.

## Scoring Dimensions

### 1. Function Match (功能匹配度)
How well does the asset's functionality cover the requirement?

| Score | Criteria |
|-------|----------|
| 90-100 | Exact match — asset was built for this exact purpose |
| 70-89 | Covers 80%+ of required features, minor gaps |
| 50-69 | Covers core features but significant gaps remain |
| 30-49 | Only partial overlap, major features missing |
| 0-29 | Fundamentally different purpose |

### 2. Interface Match (接口匹配度)
How well do the asset's Props/API contract align with the requirement?

| Score | Criteria |
|-------|----------|
| 90-100 | Props interface is a perfect superset of what's needed |
| 70-89 | Most props match, 1-2 need renaming or type conversion |
| 50-69 | Several props mismatch, some restructuring needed |
| 30-49 | Significant interface differences, major rework needed |
| 0-29 | Completely incompatible interface |

### 3. UI Match (UI 匹配度)
How visually consistent is the asset with the project's design system?

| Score | Criteria |
|-------|----------|
| 90-100 | Matches design system exactly (colors, spacing, typography) |
| 70-89 | Uses same Tailwind token scale, minor visual tweaks needed |
| 50-69 | Similar visual style but different spacing/color tokens |
| 30-49 | Different design language, significant restyling needed |
| 0-29 | Completely different visual style |

### 4. Extension Cost (扩展成本)
How difficult is it to modify the asset to fully meet requirements?

| Score | Criteria |
|-------|----------|
| 90-100 | Zero modifications needed — use as-is |
| 70-89 | Minor additions (1-2 new props, simple conditional rendering) |
| 50-69 | Moderate changes (new sub-component, additional API calls) |
| 30-49 | Major refactoring (restructure internal logic, significant new features) |
| 0-29 | Easier to build from scratch than modify |

### 5. Maintenance Risk (维护风险)
How risky is it to depend on this asset long-term?

| Score | Criteria |
|-------|----------|
| 90-100 | Well-tested, actively maintained, stable API, good documentation |
| 70-89 | Reasonably stable, documented, minor known issues |
| 50-69 | Somewhat unstable, sparse documentation, known bugs |
| 30-49 | Deprecated or unmaintained, many open issues |
| 0-29 | Abandoned, broken, no documentation |

## Decision Matrix

| Average Score | Decision | Label |
|---------------|----------|-------|
| 80-100 | **Use as-is** | `use` |
| 60-79 | **Extend with modifications** | `extend` |
| 40-59 | **Create wrapper/replacement** | `create` |
| 0-39 | **Skip — build from scratch** | `skip` |

## Gap Severity Classification

When an asset gap is identified (no suitable candidate found):

| Severity | Criteria |
|----------|----------|
| **high** | No candidate exists, must build from scratch, blocks core feature |
| **medium** | Partial candidate exists, significant extension needed |
| **low** | Candidate nearly fits, minor adjustments needed |
