(() => {
  const headings = Array.from(document.querySelectorAll('main h2, main .page-hero h1'));
  const labels = headings.map(heading => {
    let span = heading.querySelector(':scope > .bh-title-label');
    if (!span) {
      span = document.createElement('span');
      span.className = 'bh-title-label';
      span.append(...heading.childNodes);
      heading.append(span);
    }
    let text = null;
    if (heading.tagName === 'H2') {
      text = span.querySelector(':scope > .bh-title-text');
      if (!text) {
        text = document.createElement('span');
        text.className = 'bh-title-text';
        text.append(...span.childNodes);
        span.append(text);
      }
    }
    heading.dataset.fittedTitle = '';
    return [heading, span, text];
  });
  let pending = 0;
  function fit() {
    pending = 0;
    for (const [heading, span, text] of labels) {
      if (!heading.getClientRects().length) continue;
      if (text) {
        text.style.removeProperty('--bh-title-compression');
        const naturalWidth = text.getBoundingClientRect().width;
        const availableWidth = span.getBoundingClientRect().width;
        if (naturalWidth > availableWidth && availableWidth > 0) {
          text.style.setProperty('--bh-title-compression', String((availableWidth - .5) / naturalWidth));
        }
        continue;
      }
      heading.style.removeProperty('font-size');
      const base = parseFloat(getComputedStyle(heading).fontSize);
      const range = document.createRange();
      range.selectNodeContents(span);
      const available = () => Math.min(heading.clientWidth, span.getBoundingClientRect().width || heading.clientWidth);
      const fits = () => range.getBoundingClientRect().width <= available() + .15;
      if (fits()) continue;
      let low = 10;
      let high = base;
      while (high - low > .2) {
        const size = (low + high) / 2;
        heading.style.fontSize = size + 'px';
        if (fits()) low = size;
        else high = size;
      }
      heading.style.fontSize = low.toFixed(2) + 'px';
    }
  }
  function schedule() {
    if (!pending) pending = requestAnimationFrame(fit);
  }
  if ('ResizeObserver' in window) {
    const widths = new WeakMap();
    const observer = new ResizeObserver(entries => {
      let changed = false;
      for (const entry of entries) {
        const width = entry.target.getBoundingClientRect().width;
        if (widths.get(entry.target) !== width) changed = true;
        widths.set(entry.target, width);
      }
      if (changed) schedule();
    });
    for (const [heading] of labels) observer.observe(heading);
  }
  window.addEventListener('resize', schedule, {passive: true});
  document.fonts?.ready.then(schedule);
  document.fonts?.addEventListener('loadingdone', schedule);
  fit();
})();
