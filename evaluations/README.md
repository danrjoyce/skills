# Evaluation practice

Evaluation supports development. Begin with inexpensive deterministic tests; increase effort only when uncertainty, risk or expected value justifies it.

## Levels

1. Syntax and structure: run `npm ci --ignore-scripts`, `npm run test-skills` and `npm run check-skills`. The frontmatter check uses a real YAML parser and rejects duplicate keys and missing or invalid required metadata. It checks the skill tree, not arbitrary research candidates.
2. Host compatibility: use the intended host's actual validator, installation/discovery mechanism and a disposable workspace. Record host and version, check whether the skill is discovered and available, and exercise positive and near-miss requests. A generic YAML check is not a host compatibility test. If unavailable, report not tested. Never infer activation from the final answer alone.
3. Behaviour and economy: compare the same task, starting state, model, harness, tools and resource budget with and without a skill. Repeat trials as needed; predefine outcome rubric, stopping rule and comparison. Record quality, failure, token usage, latency, tool calls and human effort. Mark missing telemetry as unknown, not zero. Use external or blinded scoring when proportionate. No superiority claim from a one-sided score.

## Minimum record

Assign each attempt a unique run ID (UUID), keep its raw result and record model/harness/skill revisions, task and condition IDs, initial state, resource limits, activation evidence, outcome/rubric, elapsed time, consumption and intervention. Keep the original record immutable; append corrections rather than overwriting. Concurrent runs must not share output paths.

Classify execution separately from task outcome. Execution: completed, recovered infrastructure error, unrecovered infrastructure error, or interrupted. Outcome: pass, fail, partial, or unscored. A recovered error does not invalidate a completed scored trial. Report exclusions, missing trials, budget differences, uncertainty and sample sizes; retain failures and avoid silently discarding records. Use paired comparisons for causal claims.

## First experiments

- Review scope: committed-only, staged-only, unstaged-only, new-file-only, unrelated edits and overlapping changes; check that no repository mutation occurs during review.
- Delegation economy (research proposal): compare direct execution, concise single-agent review, fixed two-agent review and adaptive review on identical seeded-defect tasks; measure detection, false positives and resource use. Do not promote adaptive delegation before evidence warrants it.

## Provenance

These independent changes were informed by [upstream review scope](https://github.com/mattpocock/skills/commit/793bb190af8077b579b3d0e1b6dcfc5f41c21f6f), [setup reporting](https://github.com/mattpocock/skills/commit/1f8d61cb8488f474a657391d7d7bdb78a36642d7), [frontmatter validation](https://github.com/mattpocock/skills/commit/37209058e45b7c60b36218b7392df0ebcceb247a), [host validation](https://github.com/addyosmani/agent-skills/pull/812), [SkillsBench reporting](https://github.com/benchflow-ai/skillsbench/commit/2adce5ab404c0820cb791486f27c44f09df4cfde) and NVIDIA SkillEvaluator's [recovered errors](https://github.com/NVIDIA/SkillEvaluator/commit/9cabcc610ec2646560cf11135a1c215d2b3a80b9), [unique reports](https://github.com/NVIDIA/SkillEvaluator/commit/ea11253f4574d8a46be6ad16d0763d357cb337c3) and [expanded scanning](https://github.com/NVIDIA/SkillEvaluator/commit/477d15878ca49c4963e7624f75980135b4709858). Security scanning should cover supported code and executable scripts, including extensionless scripts, without treating a scanner pass as proof of safety. No external evaluation framework or scanner is imported. Existing MIT attribution remains intact.
