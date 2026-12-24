# PR notes

Supersedes the patch-based approach. `SKILL.md` is now complete and the folder loads as a skill on its own.

## What changed

- `SKILL.md` added — frontmatter, both prior changes folded in ("Files, not snapshots", "Reference implementation"), description extended, two error rows added, one gotcha added.
- Folder `README.md` added — human orientation, file table, use snippet.
- Root `README.md` added — repo orientation.
- `patches/` retained as a review trail, no longer load-bearing.

## Why the folder didn't load before

The earlier bundles shipped a diff against the upstream `SKILL.md`, not the file. Applied to a repo that has no upstream `SKILL.md`, a diff has nothing to patch, so the folder contained assets and references but no skill: no frontmatter, no body, nothing for a runtime to discover.

## Review checklist

- [x] Frontmatter `name` + `description`, concrete
- [x] Surface table
- [x] Errors and Gotchas
- [x] Cross-links
- [x] Assets and references relative to `SKILL.md`
- [x] No new hosts, no curl, no secrets
- [x] Folder loads without any patch applied