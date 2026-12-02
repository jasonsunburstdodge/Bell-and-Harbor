(() => {
  const selector = 'main :is(a[href],button,summary):not(.lake-video-location a),.lake-header button,.lake-navigation .lake-order';
  const observed = new WeakSet();
  let frame = 0;
  const observer = 'ResizeObserver' in window ? new ResizeObserver(schedule) : null;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function hash(text) {
    let value = 2166136261;
    for (const ch of text) value = Math.imul(value ^ ch.charCodeAt(0), 16777619);
    return value >>> 0;
  }
  function textRects(button) {
    const out = [];
    const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent.trim() || node.parentElement.closest('.bh-button-art,[aria-hidden=true]')) continue;
      range.selectNodeContents(node);
      out.push(...Array.from(range.getClientRects()));
    }
    return out;
  }
  function render() {
    frame = 0;
    const buttons = Array.from(document.querySelectorAll(selector));
    buttons.forEach((button, index) => {
      if (!observed.has(button)) {
        observed.add(button);
        observer?.observe(button);
      }
      const box = button.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const key = hash(button.textContent.trim() + '|' + (button.getAttribute('href') || '') + '|' + index);
      let art = button.querySelector(':scope > .bh-button-art');
      if (!art) {
        art = document.createElement('b');
        art.className = 'bh-button-art';
        art.setAttribute('aria-hidden', 'true');
        for (const cls of ['bh-button-water','bh-button-cypress bh-button-cypress--left','bh-button-cypress bh-button-cypress--right']) {
          const part = document.createElement('b');
          part.className = cls;
          art.append(part);
        }
        button.classList.add('bh-button-planted');
        button.append(art);
      }
      const rects = textRects(button);
      const compact = box.width < 120 || box.height < 39;
      const generous = box.width >= 210 && box.height >= 44;
      const left = (key & 1) === 0;
      const both = generous && key % 7 === 0;
      const n = compact ? 1 : generous ? 1 + ((key >>> 5) % 3) : 1 + ((key >>> 5) % 2);
      for (const [i, tree] of Array.from(art.querySelectorAll('.bh-button-cypress')).entries()) {
        if (!both && (i === 0) !== left) {
          tree.hidden = true;
          continue;
        }
        tree.hidden = false;
        const h = compact ? 20 + ((key >>> 3) % 5) : 28 + ((key >>> 3) % (generous ? 12 : 7));
        const count = both && i === 1 ? 1 : n;
        tree.dataset.count = String(count);
        tree.style.setProperty('--tree-height', h + 'px');
        tree.style.setProperty('--tree-width', (h * [0,.86,1.11,1.3][count]) + 'px');
        const baseDrop = compact ? 7 : 9;
        tree.style.setProperty('--tree-drop', baseDrop + 'px');
        const treeRect = tree.getBoundingClientRect();
        let drop = baseDrop;
        for (const r of rects) {
          if (r.left < treeRect.right + 1 && r.right > treeRect.left - 1 &&
              r.bottom > treeRect.top - 2 && r.top < treeRect.bottom) {
            drop = Math.max(drop, Math.ceil(baseDrop + r.bottom - treeRect.top + 2));
          }
        }
        tree.style.setProperty('--tree-drop', Math.min(drop,h + 2) + 'px');
      }
    });
  }
  new MutationObserver(records => {
    if (records.some(r => Array.from(r.addedNodes).some(n => n.nodeType !== 1 || !n.matches('.bh-button-art')) ||
                          Array.from(r.removedNodes).some(n => n.nodeType === 1 && n.matches('.bh-button-art')))) schedule();
  }).observe(document.body,{childList:true,subtree:true});
  window.addEventListener('resize',schedule,{passive:true});
  document.fonts?.ready.then(schedule);
  render();
})();
