(() => {
  'use strict';

  const phoneHref = 'tel:+19723697086';

  function init() {
    const readyAttribute = 'data-order-call-initialized';
    if (document.documentElement.hasAttribute(readyAttribute)) return;
    document.documentElement.setAttribute(readyAttribute, '');

    const dialog = document.createElement('dialog');
    const supported = typeof dialog.showModal === 'function';
    let returnFocus = null;
    let scrollState = null;
    let backdropPressed = false;

    function uniqueId(base) {
      let id = base;
      let suffix = 2;
      while (document.getElementById(id)) id = base + '-' + suffix++;
      return id;
    }

    function lockScroll() {
      if (scrollState) return;
      const body = document.body;
      const properties = ['position', 'top', 'left', 'right', 'width', 'overflow-x', 'overflow-y'];
      scrollState = {
        x: window.scrollX,
        y: window.scrollY,
        hadStyle: body.hasAttribute('style'),
        properties: properties.map(name => [name, body.style.getPropertyValue(name), body.style.getPropertyPriority(name)])
      };
      body.style.setProperty('position', 'fixed');
      body.style.setProperty('top', -scrollState.y + 'px');
      body.style.setProperty('left', -scrollState.x + 'px');
      body.style.setProperty('right', '0');
      body.style.setProperty('width', '100%');
      body.style.setProperty('overflow-x', 'hidden');
      body.style.setProperty('overflow-y', 'hidden');
    }

    function unlockScroll() {
      if (!scrollState) return;
      const state = scrollState;
      scrollState = null;
      const body = document.body;
      for (const [name, value, priority] of state.properties) {
        if (value) body.style.setProperty(name, value, priority);
        else body.style.removeProperty(name);
      }
      if (!state.hadStyle && !body.style.length) body.removeAttribute('style');
      window.scrollTo({left: state.x, top: state.y, behavior: 'instant'});
    }

    function openDialog(trigger) {
      if (!supported) return false;
      if (dialog.open) return true;
      returnFocus = trigger || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      lockScroll();
      try {
        dialog.showModal();
        callLink.focus({preventScroll: true});
        return true;
      } catch (_) {
        unlockScroll();
        returnFocus = null;
        return false;
      }
    }

    function isOutside(event) {
      const rect = dialog.getBoundingClientRect();
      return event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom;
    }

    const callLink = document.createElement('a');
    if (supported) {
      dialog.id = uniqueId('order-call-dialog');
      dialog.className = 'order-call-dialog';
      dialog.setAttribute('aria-modal', 'true');

      const title = document.createElement('h2');
      title.id = uniqueId('order-call-title');
      title.className = 'order-call-title';
      title.textContent = 'Call to place an order for delivery or pickup.';
      dialog.setAttribute('aria-labelledby', title.id);

      const closeButton = document.createElement('button');
      closeButton.type = 'button';
      closeButton.className = 'order-call-close';
      closeButton.setAttribute('aria-label', 'Close ordering message');
      closeButton.textContent = '\u00d7';
      closeButton.addEventListener('click', () => dialog.close());

      callLink.className = 'order-call-action';
      callLink.href = phoneHref;
      callLink.textContent = 'Call 972.369.7086';
      callLink.setAttribute('autofocus', '');

      dialog.append(closeButton, title, callLink);
      document.body.append(dialog);
      dialog.addEventListener('keydown', event => {
        if (event.key !== 'Tab') return;
        event.preventDefault();
        const toClose = event.shiftKey ? document.activeElement !== closeButton : document.activeElement === callLink;
        (toClose ? closeButton : callLink).focus({preventScroll: true});
      });

      dialog.addEventListener('pointerdown', event => {
        backdropPressed = event.target === dialog && isOutside(event);
      });
      dialog.addEventListener('pointercancel', () => { backdropPressed = false; });
      dialog.addEventListener('click', event => {
        const close = backdropPressed && event.target === dialog && isOutside(event);
        backdropPressed = false;
        if (close) dialog.close();
      });
      // Native Escape handling closes the dialog and reaches the same cleanup.
      dialog.addEventListener('close', () => {
        backdropPressed = false;
        unlockScroll();
        const trigger = returnFocus;
        returnFocus = null;
        if (trigger && trigger.isConnected && typeof trigger.focus === 'function') {
          trigger.focus({preventScroll: true});
        }
      });
    }

    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const trigger = event.target.closest('[data-order-call]');
      if (!trigger || trigger.hasAttribute('disabled') || trigger.getAttribute('aria-disabled') === 'true') return;

      if (openDialog(trigger)) {
        event.preventDefault();
      } else if (!(trigger instanceof HTMLAnchorElement)) {
        // Telephone links retain their native fallback; buttons need the same handoff.
        event.preventDefault();
        window.location.href = phoneHref;
      }
    });

    if (document.body.hasAttribute('data-order-call-auto')) openDialog(null);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();
