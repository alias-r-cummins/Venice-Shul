# File launch, in detail

Companion to [`../SKILL.md`](../SKILL.md). The skill states the invariants; this
file explains them and maps each failure to the rule it breaks.

## Invariants and why

1. **`<a>`, never a `<button>`.** `window.open` from a sandboxed frame is swallowed
   by popup blocking. An anchor click is a navigation.
2. **Real `href` to a blob URL.** `#` until armed is acceptable; a handler alone
   cannot be right-clicked.
3. **`target="_blank"` + `rel="noopener"`** on the open anchor.
4. **Direct child of `<body>`.** A right-click resolves against the deepest element
   under the cursor, so a nested anchor answers only on the pixels you hit, and
   inherits overflow, stacking and hit-area clipping from whatever wraps it.
5. **Bare text node.** Any inner element is another hit-test target.
6. **Never `pointer-events: none`,** including when disabled. Style disabled with
   colour and border.
7. **Revoke before reassigning.** Each arm leaks a URL otherwise.
8. **Arm only after the blob exists.** A stale href is worse than none.
9. **Stays armed.** Only an input change disarms.
10. **`download` and a filename on the save anchor only.** On the open anchor it
    turns the navigation into a save and the menu item stops being useful.

## Failure modes

| Symptom | Breaks |
|---|---|
| Click does nothing, no menu | 4 |
| Menu appears only on some pixels | 5 |
| Menu appears, tab is blank | 7, 8 |
| Band greyed and inert | 6 |
| Tab opens then closes | 10 |
| Saves as `download.pdf` | 10 |

## Use

```js
import { createLauncher } from './launch-file.js';
import { validate } from './validate.js';

const launcher = createLauncher(openA, saveA, { saveLabel: 'Save the PDF' });

try {
  const blob = build();                      // Blob with a MIME type
  launcher.arm(blob, 'document.pdf');
  const results = validate(openA, saveA, blob);
  if (results.some(r => !r.ok)) console.table(results);
} catch (e) {
  launcher.fail(e.message);
}
```

`assets/demo.html` is a runnable page. Serve it over `python3 -m http.server`
because the module import needs a real origin.