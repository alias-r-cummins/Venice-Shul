// launch-file.js — arm a save/open pair for a generated file.
// Markup discipline is not enforceable at runtime: the anchors must already be
// direct children of <body> with a bare text node inside. See ../SKILL.md.

export function createLauncher(openEl, saveEl, opts = {}) {
  let lastURL = null;

  function arm(blob, filename) {
    if (!(blob instanceof Blob) || blob.size === 0) throw new Error('empty blob');
    if (lastURL) URL.revokeObjectURL(lastURL);
    lastURL = URL.createObjectURL(blob);
    openEl.href = lastURL;
    openEl.textContent = opts.openLabel || 'Right-click \u2192 Open in new tab';
    openEl.dataset.armed = '1';
    saveEl.href = lastURL;
    if (filename) saveEl.setAttribute('download', filename);
    saveEl.textContent = opts.saveLabel || 'Save';
    saveEl.dataset.armed = '1';
    return lastURL;
  }

  function fail(msg) {
    openEl.textContent = 'Build failed: ' + msg;
    saveEl.textContent = 'Build failed';
  }

  function disarm() {
    if (lastURL) { URL.revokeObjectURL(lastURL); lastURL = null; }
    for (const el of [openEl, saveEl]) {
      el.removeAttribute('href');
      delete el.dataset.armed;
    }
    openEl.textContent = 'Building\u2026';
    saveEl.textContent = 'Building\u2026';
  }

  return { arm, fail, disarm };
}
