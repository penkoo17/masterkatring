/**
 * View: FAQ Accordion dengan transisi ketinggian halus (CSS Grid Rows)
 */
(function (global) {
  const AppMVC = (global.AppMVC = global.AppMVC || {});
  AppMVC.View = AppMVC.View || {};

  class FaqView {
    constructor() {
      this.listEl = null;
    }

    mount() {
      this.listEl = document.getElementById('faq-list');
    }

    render(items, openId) {
      if (!this.listEl) return;
      const { escapeHtml, renderIcon } = AppMVC.View;

      this.listEl.innerHTML = items
        .map((item) => {
          const isOpen = item.id === openId;
          return `
            <div class="faq-item">
              <button
                type="button"
                class="faq-trigger"
                aria-expanded="${isOpen ? 'true' : 'false'}"
                data-faq-id="${escapeHtml(item.id)}"
              >
                <span class="faq-question">${escapeHtml(item.question)}</span>
                ${renderIcon('chevron-down', `icon faq-chevron ${isOpen ? 'is-open' : ''}`)}
              </button>
              <div class="faq-panel ${isOpen ? 'is-open' : ''}">
                <div class="faq-panel-inner">
                  <div class="faq-answer">${escapeHtml(item.answer)}</div>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    /**
     * Update state open/close in-place agar transisi grid-template-rows berjalan mulus tanpa DOM flash.
     */
    updateState(openId) {
      if (!this.listEl) return;
      const items = this.listEl.querySelectorAll('.faq-item');
      items.forEach((itemEl) => {
        const btn = itemEl.querySelector('button[data-faq-id]');
        const panel = itemEl.querySelector('.faq-panel');
        const chevron = itemEl.querySelector('.faq-chevron');
        if (!btn || !panel) return;

        const isOpen = btn.getAttribute('data-faq-id') === openId;
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        panel.classList.toggle('is-open', isOpen);
        if (chevron) chevron.classList.toggle('is-open', isOpen);
      });
    }

    bindToggle(handler) {
      if (!this.listEl) return;
      this.listEl.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-faq-id]');
        if (!btn) return;
        handler(btn.getAttribute('data-faq-id'));
      });
    }
  }

  AppMVC.View.FaqView = FaqView;
})(window);
