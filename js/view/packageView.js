/**
 * View: Katalog Paket & Harga dengan Filter Tab + Glassmorphism + Liquid Sheen
 */
(function (global) {
  const AppMVC = (global.AppMVC = global.AppMVC || {});
  AppMVC.View = AppMVC.View || {};

  class PackageView {
    constructor() {
      this.tabsEl = null;
      this.descEl = null;
      this.gridEl = null;
    }

    mount() {
      this.tabsEl = document.getElementById('package-tabs');
      this.descEl = document.getElementById('package-category-desc');
      this.gridEl = document.getElementById('package-grid');
    }

    render({ categories, activeCategory, activeMeta, packages, getCategoryLabel, getWaUrl }) {
      if (!this.tabsEl || !this.descEl || !this.gridEl) return;
      const { escapeHtml, renderIcon, renderBadge } = AppMVC.View;

      this.tabsEl.innerHTML = categories
        .map((cat) => {
          const isActive = cat.id === activeCategory;
          return `
            <button
              type="button"
              role="tab"
              class="tab-btn ${isActive ? 'is-active' : ''}"
              aria-selected="${isActive ? 'true' : 'false'}"
              aria-controls="package-grid"
              data-category="${escapeHtml(cat.id)}"
            >
              ${escapeHtml(cat.label)}
            </button>
          `;
        })
        .join('');

      this.descEl.textContent = activeMeta.description;

      this.gridEl.setAttribute('data-active-category', activeCategory);
      this.gridEl.innerHTML = packages
        .map((pkg, idx) => {
          const badgeHtml = renderBadge(pkg.badge);
          const termsNoteHtml =
            pkg.termsNote && pkg.termsNote.trim()
              ? `<p class="pkg-terms">${escapeHtml(pkg.termsNote)}</p>`
              : '';

          const detailsHtml = pkg.details
            .map(
              (item) => `
                <li class="pkg-detail-item">
                  ${renderIcon('check', 'icon icon-sm icon-accent')}
                  <span>${escapeHtml(item)}</span>
                </li>
              `
            )
            .join('');

          const isFeatured = Boolean(pkg.badge && pkg.badge.trim());
          const ctaClass = isFeatured ? 'btn btn-primary btn-full' : 'btn btn-secondary btn-full';
          const catPrefix =
            activeCategory === 'semua' && getCategoryLabel
              ? `${escapeHtml(getCategoryLabel(pkg.category))} · `
              : '';

          return `
            <article
              class="pkg-card pkg-card-enter liquid-glass glass-interactive liquid-sheen ${isFeatured ? 'is-featured' : ''}"
              style="animation-delay: ${Math.min(idx, 5) * 65}ms"
            >
              <div>
                <div class="pkg-card-head">
                  <div>
                    <h3 class="pkg-title">${escapeHtml(pkg.name)}</h3>
                    <p class="pkg-portions">${catPrefix}${escapeHtml(pkg.portions)}</p>
                  </div>
                  ${badgeHtml}
                </div>

                <div class="pkg-pricing">
                  <p class="pkg-price">${escapeHtml(pkg.priceRange)}</p>
                  <p class="pkg-summary">${escapeHtml(pkg.summary)}</p>
                  ${termsNoteHtml}
                </div>

                <ul class="pkg-details">
                  ${detailsHtml}
                </ul>

                <div class="pkg-packaging">
                  ${renderIcon('package', 'icon icon-sm icon-muted')}
                  <span>${escapeHtml(pkg.packaging)}</span>
                </div>
              </div>

              <div class="pkg-actions">
                <a
                  href="${escapeHtml(getWaUrl(pkg))}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="${ctaClass}"
                >
                  ${renderIcon('message-circle', 'icon icon-sm')}
                  <span>Pesan paket ini via WA</span>
                </a>
              </div>
            </article>
          `;
        })
        .join('');
    }

    bindTabChange(handler) {
      if (!this.tabsEl) return;
      this.tabsEl.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-category]');
        if (!btn) return;
        handler(btn.getAttribute('data-category'));
      });
    }
  }

  AppMVC.View.PackageView = PackageView;
})(window);
