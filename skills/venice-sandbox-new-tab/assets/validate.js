// validate.js — assert the invariants. Run before shipping, not after a report.

export function validate(openEl, saveEl, blob) {
  const out = [];
  const check = (name, ok) => out.push({ name, ok });

  check('direct child of body',
    openEl.parentElement === document.body && saveEl.parentElement === document.body);
  check('single text node',
    openEl.childNodes.length === 1 && openEl.childNodes[0].nodeType === 3);
  check('no pointer-events none', getComputedStyle(openEl).pointerEvents !== 'none');
  check('href is a blob URL', (openEl.href || '').startsWith('blob:'));
  check('armed', openEl.dataset.armed === '1' && saveEl.dataset.armed === '1');
  check('download on save only',
    saveEl.hasAttribute('download') && !openEl.hasAttribute('download'));
  check('blob has bytes', blob instanceof Blob && blob.size > 0);

  return out;
}
