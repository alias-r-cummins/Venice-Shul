# PR notes

Assets and a reference file for the existing `venice-sandbox-new-tab` skill. No new skill folder — the anchor surface is already there, and a second one would duplicate it.

**Applies on top of** `patches/venice-sandbox-new-tab.patch` from the earlier PR (the "Files, not snapshots" section). Merge that first or the hunks will conflict.

`CONTRIBUTING.md` permits supporting files alongside `SKILL.md`, referenced relatively.

## Contents

- `assets/launch-file.js` — arm/fail/disarm with revoke-on-rearm
- `assets/validate.js` — seven invariant checks, returns records
- `assets/demo.html` — runnable page, imports both
- `references/file-launch.md` — invariant reasoning and failure-to-rule table
- `patches/asset-links.patch` — SKILL.md wiring, description, one gotcha

## Review checklist

- [x] No new skill folder
- [x] Supporting files relative to `SKILL.md`
- [x] Assets are dependency-free ES modules
- [x] Demo is self-validating
- [x] No new hosts, no curl, no secrets
- [ ] Verify patch applies after the earlier one

## Commit message

```
Add launcher and validator assets to sandbox-new-tab

The skill states the invariants in prose, which is right, but prose does not
run. Ship the implementation: a launcher with revoke-on-rearm and a failure
path, a validator that asserts all seven runtime-checkable invariants, and a
demo that runs both.

Markup discipline stays manual — a nested anchor cannot be fixed from inside
the module — so the validator is the enforcement point, and the SKILL.md now
says to run it before shipping rather than after a report.
```