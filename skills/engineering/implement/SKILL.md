---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

Implement the work described by the user in the spec or tickets. Record the starting HEAD and existing worktree changes before editing; preserve unrelated user changes.

Use /tdd where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Once done, use /code-review against the recorded starting commit, scoped to this task's working-tree changes, before committing. Resolve material findings or report unresolved ones. Commit only this task's reviewed changes to the current branch; if task and unrelated edits cannot be safely separated, leave them untouched and report the blocker.
