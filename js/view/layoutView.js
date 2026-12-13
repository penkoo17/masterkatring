/**
 * View: Kerangka utama Swiss Design + Liquid Glass + Parallax
 * Navigasi: PC Pill Navbar & Mobile Floating Bottom Navbar (Paket, Galeri, FAQ, Kontak, WA)
 * Galeri: iOS Recent App Stack horizontal scrolling
 * Testimoni: Compact horizontal swipe di mobile, 3-kolom rapi di desktop
 */
(function (global) {
  const AppMVC = (global.AppMVC = global.AppMVC || {});
  AppMVC.View = AppMVC.View || {};

  const MOBILE_NAV_ICONS = {
    '#paket': 'package',
    '#galeri': 'image',
    '#faq': 'help-circle',
    '#kontak': 'compass',
  };

  class LayoutView {
    constructor(rootEl) {
      this.rootEl = rootEl;
    }

    render({ config, buildWaUrl, content }) {
      const { escapeHtml, renderBrandMark, renderIcon } = AppMVC.View;
      const defaultWaUrl = buildWaUrl(config.defaultWaMessage);
      const faqWaUrl = buildWaUrl(
        `Assalamualaikum ${config.brandName}, saya ada pertanyaan tambahan mengenai pemesanan.`
      );
      const year = new Date().getFullYear();

      this.rootEl.innerHTML = `
        <!-- Tactile Fine Grain Texture & Top Swiss Scroll Progress -->
        <div class="grain-overlay" aria-hidden="true"></div>
        <div id="scroll-progress" class="scroll-progress-bar" aria-hidden="true"></div>

        <!-- PC / Desktop: Liquid Glass Floating Pill Navbar -->
        <header class="desktop-pill-nav-wrap">
          <div class="desktop-pill-nav liquid-glass liquid-sheen">
            <a href="#" class="brand-link">
              ${renderBrandMark()}
              <span class="brand-name">${escapeHtml(config.brandName)}</span>
            </a>

            <nav class="pill-nav-links" aria-label="Navigasi utama desktop">
              ${config.navLinks
                .map(
                  (link) =>
                    `<a href="${escapeHtml(link.href)}" class="pill-nav-link" data-nav-target="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`
                )
                .join('')}
            </nav>

            <a href="${escapeHtml(defaultWaUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-pill-sm">
              ${renderIcon('message-circle', 'icon icon-sm')}
              <span>Konsultasi WA</span>
            </a>
          </div>
        </header>

        <!-- Mobile: Compact Top Liquid Glass Brand Pill -->
        <div class="mobile-top-bar liquid-glass">
          <a href="#" class="brand-link">
            ${renderBrandMark()}
            <span class="brand-name">${escapeHtml(config.brandName)}</span>
          </a>
          <a href="${escapeHtml(defaultWaUrl)}" target="_blank" rel="noopener noreferrer" class="mobile-top-wa">
            ${renderIcon('message-circle', 'icon icon-xs')}
            <span>Konsultasi</span>
          </a>
        </div>

        <!-- Mobile: Floating Bottom Liquid Glass Navbar -->
        <nav class="mobile-floating-nav liquid-glass" aria-label="Navigasi mobile">
          ${config.navLinks
            .map((link) => {
              const iconName = MOBILE_NAV_ICONS[link.href] || 'compass';
              return `
                <a href="${escapeHtml(link.href)}" class="mobile-float-link" data-nav-target="${escapeHtml(link.href)}">
                  ${renderIcon(iconName, 'icon icon-sm')}
                  <span>${escapeHtml(link.label)}</span>
                </a>
              `;
            })
            .join('')}
          <a href="${escapeHtml(defaultWaUrl)}" target="_blank" rel="noopener noreferrer" class="mobile-float-wa" aria-label="Chat WhatsApp">
            ${renderIcon('message-circle', 'icon icon-sm')}
            <span>WA</span>
          </a>
        </nav>

        <main>
          <!-- 01. Hero Section (Parallax Backdrop + Swiss Grid + Liquid Glass) -->
          <section class="hero-section">
            <div class="parallax-bg-layer" data-parallax="0.52">
              <img
                src="./assets/images/parallax-backdrop.jpg"
                alt=""
                aria-hidden="true"
                class="parallax-bg-img"
              />
            </div>
            <div class="hero-vignette" aria-hidden="true"></div>
            <div class="hero-swiss-lines" aria-hidden="true"></div>

            <div class="container hero-container">
              <div class="hero-grid">
                <div class="hero-copy">
                  <div class="hero-area-pill liquid-glass-dark reveal-item">
                    ${renderIcon('map-pin', 'icon icon-xs icon-champagne')}
                    <span>Melayani ${escapeHtml(config.serviceArea)}</span>
                  </div>

                  <h1 class="hero-headline reveal-item" data-delay="60">
                    Aqiqah syariah &amp; katering rumahan, <em>tepat waktu</em> di setiap momen
                  </h1>

                  <p class="hero-subhead reveal-item" data-delay="120">
                    Dimasak 100% halal di dapur higienis lengkap dokumentasi penyembelihan serta sertifikat aqiqah, diantar hangat langsung ke rumah maupun lokasi acara Anda.
                  </p>

                  <div class="hero-actions reveal-item" data-delay="180">
                    <a href="${escapeHtml(defaultWaUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-hero">
                      ${renderIcon('message-circle', 'icon')}
                      <span>Pesan via WA</span>
                    </a>
                    <a href="#paket" class="btn btn-glass-dark btn-hero">
                      <span>Lihat Paket</span>
                      ${renderIcon('arrow-down-right', 'icon icon-champagne')}
                    </a>
                  </div>

                  <div class="hero-metrics reveal-item" data-delay="240">
                    <div>
                      <p class="hero-metric-val">50+ Box</p>
                      <p class="hero-metric-label">Aqiqah 1–2 ekor</p>
                    </div>
                    <div>
                      <p class="hero-metric-val">25+ Box</p>
                      <p class="hero-metric-label">Nasi box acara</p>
                    </div>
                    <div>
                      <p class="hero-metric-val">100+ Porsi</p>
                      <p class="hero-metric-label">Prasmanan buffet</p>
                    </div>
                  </div>
                </div>

                <div class="hero-visual reveal-media" data-delay="140" data-parallax="-0.12">
                  <div class="hero-editorial-stack">
                    <figure class="hero-figure">
                      <span class="hero-fig-tag liquid-glass-dark">FIG. 01 · AQIQAH KEBULI</span>
                      <img
                        src="./assets/images/hero-dish.jpg"
                        alt="Hidangan aqiqah nasi kebuli, gulai kambing dalam mangkuk keramik krem, sate kambing, dan acar segar di atas meja kayu dan linen"
                        fetchpriority="high"
                        class="hero-img"
                      />
                    </figure>

                    <div class="hero-editorial-bottom">
                      <div class="hero-glass-spec liquid-glass-dark glass-interactive liquid-sheen">
                        <div class="hero-spec-col">
                          <span class="hero-spec-label">Sajian Utama</span>
                          <p class="hero-spec-val">Kebuli Basmati &amp; Gulai</p>
                        </div>
                        <span class="hero-spec-divider" aria-hidden="true"></span>
                        <div class="hero-spec-col">
                          <span class="hero-spec-label">Jaminan</span>
                          <p class="hero-spec-val">Halal MUI · Video</p>
                        </div>
                      </div>

                      <div class="hero-mini-strip" aria-label="Pratinjau layanan lainnya">
                        <a href="#galeri" class="hero-mini-thumb liquid-glass-dark">
                          <img
                            src="./assets/images/gallery-box.jpg"
                            alt="Kemasan Nasi Box Rapi"
                            loading="lazy"
                          />
                          <span>Nasi Box</span>
                        </a>
                        <a href="#galeri" class="hero-mini-thumb liquid-glass-dark">
                          <img
                            src="./assets/images/gallery-prasmanan.jpg"
                            alt="Penataan Meja Prasmanan"
                            loading="lazy"
                          />
                          <span>Prasmanan</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- 02. Katalog Paket & Harga (Default: Semua, Aqiqah, Nasi Box, Prasmanan) -->
          <section id="paket" class="section section-border">
            <div class="ambient-parallax" data-parallax="0.14" aria-hidden="true">
              <div class="ambient-orb-1"></div>
              <div class="ambient-orb-2"></div>
            </div>

            <div class="container section-inner">
              <div class="catalog-head reveal-item">
                <div>
                  <span class="swiss-kicker">01 — Katalog Menu</span>
                  <h2 class="section-title">Katalog paket dan harga</h2>
                  <p id="package-category-desc" class="section-desc"></p>
                </div>
                <div id="package-tabs" class="tab-bar liquid-glass" role="tablist" aria-label="Kategori paket katering"></div>
              </div>

              <div id="package-grid" class="package-grid" role="tabpanel"></div>
            </div>
          </section>

          <!-- 03. Galeri Hasil (iOS Recent App Stack Horizontal Scroll) & Ulasan Ringkas -->
          <section id="galeri" class="section gallery-band">
            <div class="parallax-bg-layer" data-parallax="0.44">
              <img
                src="./assets/images/parallax-backdrop.jpg"
                alt=""
                aria-hidden="true"
                class="parallax-bg-img"
              />
            </div>
            <div class="process-overlay" aria-hidden="true"></div>

            <div class="container section-inner">
              <div class="gallery-header reveal-item">
                <div>
                  <span class="swiss-kicker swiss-kicker-dark">02 — Galeri &amp; Ulasan</span>
                  <h2 class="section-title section-title-dark">Galeri hasil hidangan</h2>
                  <p class="section-desc section-desc-dark">
                    Geser kartu ke samping untuk melihat detail sajian aqiqah, kemasan box, dan meja prasmanan.
                  </p>
                </div>

                <div class="ios-stack-controls">
                  <span id="ios-stack-counter" class="ios-stack-counter">01 / 0${content.galleryItems.length}</span>
                  <div class="ios-stack-arrows">
                    <button type="button" id="stack-prev" class="stack-arrow-btn liquid-glass-dark" aria-label="Kartu sebelumnya">
                      ${renderIcon('chevron-left', 'icon icon-sm')}
                    </button>
                    <button type="button" id="stack-next" class="stack-arrow-btn liquid-glass-dark" aria-label="Kartu berikutnya">
                      ${renderIcon('chevron-right', 'icon icon-sm')}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- iOS Recent App Stack Horizontal Track -->
            <div class="ios-stack-viewport">
              <div id="ios-gallery-stack" class="ios-stack-track" tabindex="0" aria-label="Galeri geser horizontal">
                ${content.galleryItems
                  .map(
                    (item, idx) => `
                      <figure class="ios-stack-card liquid-glass-dark" data-stack-index="${idx}">
                        <div class="ios-card-bar">
                          <span class="ios-card-dot" aria-hidden="true"></span>
                          <span class="ios-card-tag">${escapeHtml(item.tag)}</span>
                          <span class="ios-card-num">0${idx + 1}</span>
                        </div>
                        <div class="ios-card-media">
                          <img
                            src="${escapeHtml(item.src)}"
                            alt="${escapeHtml(item.alt)}"
                            loading="lazy"
                            draggable="false"
                            class="ios-card-img"
                          />
                        </div>
                        <figcaption class="ios-card-body">
                          <h3 class="ios-card-title">${escapeHtml(item.title)}</h3>
                          <p class="ios-card-caption">${escapeHtml(item.caption)}</p>
                        </figcaption>
                      </figure>
                    `
                  )
                  .join('')}
              </div>
            </div>

            <!-- Ulasan Pelanggan (Compact Swipe di Mobile, 3-Kolom Rapi di Desktop) -->
            <div class="container section-inner reviews-wrap">
              <div class="reviews-header reveal-item">
                <h3 class="reviews-heading">Ulasan pelanggan</h3>
                <span class="reviews-hint">Geser untuk baca →</span>
              </div>

              <div class="testimonial-track">
                ${content.testimonials
                  .map(
                    (review, idx) => `
                      <blockquote class="testimonial-card liquid-glass-dark glass-interactive reveal-item" data-delay="${idx * 70}">
                        <p class="testimonial-quote">“${escapeHtml(review.quote)}”</p>
                        <footer class="testimonial-footer">
                          <div class="testimonial-author-row">
                            <cite class="testimonial-name">${escapeHtml(review.name)}</cite>
                            <span class="testimonial-portions">${escapeHtml(review.portions)}</span>
                          </div>
                          <p class="testimonial-meta">${escapeHtml(review.locationAndEvent)}</p>
                        </footer>
                      </blockquote>
                    `
                  )
                  .join('')}
              </div>
            </div>
          </section>

          <!-- 04. FAQ Singkat -->
          <section id="faq" class="section faq-section">
            <div class="container section-inner faq-layout">
              <div class="faq-intro reveal-item">
                <span class="swiss-kicker">03 — Informasi Penting</span>
                <h2 class="section-title">Pertanyaan yang sering ditanyakan</h2>
                <p class="section-desc">
                  Ringkasan ketentuan minimal order, batas waktu pemesanan, tester menu, revisi, dan sistem pembayaran.
                </p>
                <div class="faq-cta">
                  <a href="${escapeHtml(faqWaUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-md">
                    ${renderIcon('message-circle', 'icon icon-sm icon-accent')}
                    <span>Tanya admin langsung</span>
                  </a>
                </div>
              </div>

              <div class="faq-column reveal-item" data-delay="90">
                <div id="faq-list" class="faq-list liquid-glass"></div>
              </div>
            </div>
          </section>
        </main>

        <!-- 05. Lokasi Dapur, Jam Operasional & Footer (Compact & Rapi di Mobile) -->
        <footer id="kontak" class="site-footer">
          <div class="container">
            <div class="contact-header reveal-item">
              <span class="swiss-kicker swiss-kicker-dark">04 — Lokasi &amp; Kontak</span>
              <h2 class="section-title section-title-dark">Lokasi dapur dan kontak</h2>
              <p class="section-desc section-desc-dark">
                Kunjungan survei dapur atau pengambilan tester dapat dijadwalkan terlebih dahulu via WhatsApp admin.
              </p>
            </div>

            <div class="contact-grid">
              <!-- Map Card dengan Floating Maps Pill -->
              <div class="contact-map reveal-item">
                <div class="map-frame">
                  <iframe
                    title="Peta lokasi ${escapeHtml(config.brandName)}"
                    src="${escapeHtml(config.mapsEmbedUrl)}"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    class="map-iframe"
                  ></iframe>
                  <div class="map-footer-bar">
                    <span class="map-footer-area">${escapeHtml(config.serviceArea)}</span>
                    <a
                      href="${escapeHtml(config.mapsQueryUrl)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="map-open-pill liquid-glass"
                    >
                      ${renderIcon('map-pin', 'icon icon-xs icon-accent')}
                      <span>Buka Maps</span>
                      ${renderIcon('external-link', 'icon icon-xs')}
                    </a>
                  </div>
                </div>
              </div>

              <!-- Info Card Liquid Glass Dark -->
              <div class="contact-card liquid-glass-dark reveal-item" data-delay="90">
                <div class="contact-section-block">
                  <div class="contact-row-head">
                    ${renderIcon('map-pin', 'icon icon-sm icon-champagne')}
                    <h3 class="contact-label">Alamat dapur</h3>
                  </div>
                  <p class="contact-text">${escapeHtml(config.kitchenAddress)}</p>
                </div>

                <div class="contact-section-block">
                  <div class="contact-row-head">
                    ${renderIcon('clock', 'icon icon-sm icon-champagne')}
                    <h3 class="contact-label">Jam operasional</h3>
                  </div>
                  <dl class="hours-list">
                    ${config.operatingHours
                      .map(
                        (row) => `
                          <div class="hours-row">
                            <dt>${escapeHtml(row.days)}</dt>
                            <dd>${escapeHtml(row.hours)}</dd>
                          </div>
                        `
                      )
                      .join('')}
                  </dl>
                </div>

                <div class="contact-actions-stack">
                  <a href="${escapeHtml(defaultWaUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full">
                    ${renderIcon('message-circle', 'icon icon-sm')}
                    <span class="tabular-nums">WA Admin ${escapeHtml(config.whatsappDisplay)}</span>
                  </a>

                  <div class="contact-social-row">
                    <a
                      href="${escapeHtml(config.socials.instagram)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram ${escapeHtml(config.socials.instagramHandle)}"
                      class="btn btn-glass-dark btn-social"
                    >
                      ${renderIcon('instagram', 'icon icon-sm icon-champagne')}
                      <span>Instagram</span>
                    </a>

                    <a
                      href="${escapeHtml(config.socials.tiktok)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="TikTok ${escapeHtml(config.socials.tiktokHandle)}"
                      class="btn btn-glass-dark btn-social"
                    >
                      ${renderIcon('tiktok', 'icon icon-sm icon-champagne')}
                      <span>TikTok</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div class="footer-bottom">
              <p>© ${year} ${escapeHtml(config.brandName)} — ${escapeHtml(config.brandTagline)}</p>
              <div class="footer-nav">
                ${config.navLinks
                  .map(
                    (link) =>
                      `<a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </footer>

        <!-- Desktop Floating WA Pill -->
        <a
          href="${escapeHtml(defaultWaUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Konsultasi via WhatsApp"
          class="desktop-floating-wa"
        >
          ${renderIcon('message-circle', 'icon')}
          <span>Chat WA</span>
        </a>
      `;
    }

    setActiveNav(sectionHref) {
      const links = document.querySelectorAll('[data-nav-target]');
      links.forEach((link) => {
        const isMatch = link.getAttribute('data-nav-target') === sectionHref;
        link.classList.toggle('is-active', isMatch);
      });
    }
  }

  AppMVC.View.LayoutView = LayoutView;
})(window);
