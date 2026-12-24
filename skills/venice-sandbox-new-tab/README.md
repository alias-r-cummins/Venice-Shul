# venice-sandbox-new-tab

Open a sandboxed artifact in a new tab, or hand over a generated file, from a control the browser chrome can actually act on.

The agent-facing specification is [`SKILL.md`](SKILL.md). This page is the human orientation: what's in the folder and how to use it.

## Files

| Path | What it is |
|---|---|
| `SKILL.md` | The skill. Invariants, errors, gotchas. |
| `assets/launch-file.js` | Arms an open/save pair. Revokes the previous URL, throws on an empty blob. |
| `assets/validate.js` | Seven invariant checks, returned as records. |
| `assets/demo.html` | Runnable page that imports both and validates itself. |
| `references/file-launch.md` | Why each invariant exists, and a failure-to-rule table. |

## Use

```js
import { createLauncher } from './assets/launch-file.js';
import { validate } from './assets/validate.js';

const launcher = createLauncher(openA, saveA, { saveLabel: 'Save the PDF' });
try {
  const blob = build();
  launcher.arm(blob, 'document.pdf');
  console.table(validate(openA, saveA, blob));
} catch (e) {
  launcher.fail(e.message);
}
```

## The one thing the code cannot do for you

The anchors must already be direct children of `<body>` with a bare text node inside. A right-click resolves against the deepest element under the cursor, so a nested anchor answers only on the pixels you hit. No module can repair that at runtime.

Run `validate()` before shipping.

## Trying it

```bash
python3 -m http.server 8000
# open http://localhost:8000/assets/demo.html
```

The module import needs a real origin, so open it over HTTP rather than from the filesystem.