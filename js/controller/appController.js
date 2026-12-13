/**
 * Controller: Menghubungkan Model dan View, menangani interaksi Tab (termasuk Semua),
 * iOS Recent App Stack Gallery horizontal scroll, FAQ Accordion, Smooth Inertia Parallax (Lerp),
 * Scroll Progress, Scroll Reveal, Liquid Glass Pointer Refraction, dan Active Scroll-Spy Navbar.
 */
(function (global) {
  const AppMVC = (global.AppMVC = global.AppMVC || {});
  AppMVC.Controller = AppMVC.Controller || {};

  class AppController {
    constructor(rootEl) {
      const { PackageModel, FaqModel } = AppMVC.Model;
      const { LayoutView, PackageView, FaqView } = AppMVC.View;

      this.packageModel = new PackageModel();
      this.faqModel = new FaqModel();

      this.layoutView = new LayoutView(rootEl);
      this.packageView = new PackageView();
      this.faqView = new FaqView();
    }

    init() {
      const { siteConfig, buildWhatsAppUrl, contentData } = AppMVC.Model;

      this.layoutView.render({
        config: siteConfig,
        buildWaUrl: buildWhatsAppUrl,
        content: contentData,
      });

      this.packageView.mount();
      this.renderPackages();
      this.packageView.bindTabChange((categoryId) => this.handleCategoryChange(categoryId));

      this.faqView.mount();
      this.faqView.render(this.faqModel.items, this.faqModel.openId);
      this.faqView.bindToggle((faqId) => this.handleFaqToggle(faqId));

      this.initIosGalleryStack();
      this.initScrollReveal();
      this.initMotionEngine();
      this.initGlassPointerSpecular();
      this.initScrollSpy();
    }

    renderPackages() {
      this.packageView.render({
        categories: this.packageModel.categories,
        activeCategory: this.packageModel.activeCategory,
        activeMeta: this.packageModel.getActiveCategoryMeta(),
        packages: this.packageModel.getFilteredPackages(),
        getCategoryLabel: (catId) => this.packageModel.getCategoryLabel(catId),
        getWaUrl: (pkg) => this.packageModel.createPackageWaUrl(pkg),
      });
    }

    handleCategoryChange(categoryId) {
      this.packageModel.setActiveCategory(categoryId);
      this.renderPackages();
    }

    handleFaqToggle(faqId) {
      this.faqModel.toggle(faqId);
      this.faqView.updateState(this.faqModel.openId);
    }

    /**
     * iOS Recent App Stack: Horizontal scroll dengan depth scaling, 3D tilt, z-index & arrow controls.
     */
    initIosGalleryStack() {
      const track = document.getElementById('ios-gallery-stack');
      if (!track) return;

      const cards = Array.from(track.querySelectorAll('.ios-stack-card'));
      const counterEl = document.getElementById('ios-stack-counter');
      const prevBtn = document.getElementById('stack-prev');
      const nextBtn = document.getElementById('stack-next');
      if (!cards.length) return;

      let activeIndex = 0;
      let rafId = null;
      let wasDragged = false;

      const updateStackVisuals = () => {
        rafId = null;
        const trackRect = track.getBoundingClientRect();
        const centerX = trackRect.left + trackRect.width / 2;

        let closestIdx = 0;
        let closestDist = Infinity;

        cards.forEach((card, idx) => {
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.left + rect.width / 2;
          const dist = cardCenter - centerX;
          const absDist = Math.abs(dist);

          if (absDist < closestDist) {
            closestDist = absDist;
            closestIdx = idx;
          }

          const ratio = Math.max(-1.4, Math.min(1.4, dist / (rect.width * 0.85)));
          const absRatio = Math.abs(ratio);
          const scale = Math.max(0.86, 1 - absRatio * 0.11);
          const rotateY = ratio * -9;
          const translateY = absRatio * 10;
          const opacity = Math.max(0.58, 1 - absRatio * 0.28);
          const zIndex = Math.round(20 - absRatio * 10);

          card.style.transform = `perspective(1100px) translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(2)}deg)`;
          card.style.opacity = opacity.toFixed(2);
          card.style.zIndex = String(zIndex);
          card.classList.toggle('is-front', absRatio < 0.35);
        });

        activeIndex = closestIdx;
        if (counterEl) {
          counterEl.textContent = `0${activeIndex + 1} / 0${cards.length}`;
        }
      };

      const onScroll = () => {
        if (!rafId) {
          rafId = window.requestAnimationFrame(updateStackVisuals);
        }
      };

      const scrollToCard = (idx) => {
        const clamped = Math.max(0, Math.min(cards.length - 1, idx));
        const target = cards[clamped];
        if (!target) return;
        const left = target.offsetLeft - (track.clientWidth - target.clientWidth) / 2;
        track.scrollTo({ left, behavior: 'smooth' });
      };

      cards.forEach((card, idx) => {
        card.addEventListener('click', () => {
          if (wasDragged) return;
          if (idx !== activeIndex) {
            scrollToCard(idx);
          }
        });
      });

      this.enableSwipeAndDrag(track, {
        onDragStateChange: (dragged) => {
          wasDragged = dragged;
        },
        onSwipeEnd: (deltaX) => {
          if (Math.abs(deltaX) > 36) {
            scrollToCard(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
          } else {
            scrollToCard(activeIndex);
          }
        },
      });

      const reviewTrack = document.querySelector('.testimonial-track');
      if (reviewTrack) {
        this.enableSwipeAndDrag(reviewTrack);
      }

      if (prevBtn) prevBtn.addEventListener('click', () => scrollToCard(activeIndex - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => scrollToCard(activeIndex + 1));

      track.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      updateStackVisuals();
    }

    /**
     * Mendukung geser sentuhan (touch swipe) di HP & drag mouse/pointer di desktop/emulator.
     */
    enableSwipeAndDrag(trackEl, callbacks = {}) {
      let isDown = false;
      let startX = 0;
      let startScrollLeft = 0;
      let movedX = 0;

      // Touch swipe mulus di layar sentuh HP
      let touchStartX = 0;
      let touchStartY = 0;
      let touchDeltaX = 0;

      trackEl.addEventListener(
        'touchstart',
        (e) => {
          if (!e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchDeltaX = 0;
          if (callbacks.onDragStateChange) callbacks.onDragStateChange(false);
        },
        { passive: true }
      );

      trackEl.addEventListener(
        'touchmove',
        (e) => {
          if (!e.touches.length) return;
          const dx = e.touches[0].clientX - touchStartX;
          const dy = e.touches[0].clientY - touchStartY;
          if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 6) {
            touchDeltaX = dx;
            if (callbacks.onDragStateChange) callbacks.onDragStateChange(true);
          }
        },
        { passive: true }
      );

      trackEl.addEventListener(
        'touchend',
        () => {
          if (Math.abs(touchDeltaX) > 10 && callbacks.onSwipeEnd) {
            callbacks.onSwipeEnd(touchDeltaX);
          }
          setTimeout(() => {
            if (callbacks.onDragStateChange) callbacks.onDragStateChange(false);
          }, 80);
        },
        { passive: true }
      );

      // Mouse drag di desktop & simulator mobile
      trackEl.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        isDown = true;
        startX = e.pageX;
        startScrollLeft = trackEl.scrollLeft;
        movedX = 0;
        trackEl.classList.add('is-dragging');
        if (callbacks.onDragStateChange) callbacks.onDragStateChange(false);
      });

      window.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        movedX = e.pageX - startX;
        if (Math.abs(movedX) > 6 && callbacks.onDragStateChange) {
          callbacks.onDragStateChange(true);
        }
        trackEl.scrollLeft = startScrollLeft - movedX * 1.15;
      });

      window.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        trackEl.classList.remove('is-dragging');
        if (Math.abs(movedX) > 10 && callbacks.onSwipeEnd) {
          callbacks.onSwipeEnd(movedX);
        }
        setTimeout(() => {
          if (callbacks.onDragStateChange) callbacks.onDragStateChange(false);
        }, 80);
      });
    }

    /**
     * Editorial blur-to-crisp & clip-path reveal saat elemen masuk viewport.
     */
    initScrollReveal() {
      const items = document.querySelectorAll('.reveal-item, .reveal-media');
      if (!items.length) return;

      const prefersReduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced || !('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('is-visible'));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = Number(el.getAttribute('data-delay') || 0);
            if (delay > 0) {
              el.style.transitionDelay = `${delay}ms`;
            }
            el.classList.add('is-visible');
            observer.unobserve(el);
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
      );

      items.forEach((el) => observer.observe(el));
    }

    /**
     * Silky Inertia Parallax (Lerp) + Swiss Top Scroll Progress Bar di 60fps.
     */
    initMotionEngine() {
      const layers = Array.from(document.querySelectorAll('[data-parallax]')).map((el) => ({
        el,
        speed: parseFloat(el.getAttribute('data-parallax') || '0.25'),
        current: 0,
        target: 0,
      }));
      const progressBar = document.getElementById('scroll-progress');

      const prefersReduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let currentProgress = 0;
      let targetProgress = 0;
      let rafId = null;

      const computeTargets = () => {
        const viewH = window.innerHeight || 900;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - viewH);
        targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

        if (prefersReduced) return;

        layers.forEach((item) => {
          const refEl =
            item.el.classList.contains('parallax-bg-layer') ||
            item.el.classList.contains('ambient-parallax')
              ? item.el.parentElement
              : item.el;
          if (!refEl) return;
          const rect = refEl.getBoundingClientRect();
          if (rect.bottom < -220 || rect.top > viewH + 220) return;

          const normalized = (rect.top + rect.height / 2 - viewH / 2) / viewH;
          item.target = normalized * viewH * item.speed * -0.55;
        });
      };

      const tick = () => {
        let needsMore = false;

        if (progressBar) {
          const diffP = targetProgress - currentProgress;
          if (Math.abs(diffP) > 0.0005) {
            currentProgress += diffP * 0.14;
            needsMore = true;
          } else {
            currentProgress = targetProgress;
          }
          progressBar.style.transform = `scaleX(${currentProgress.toFixed(4)})`;
        }

        if (!prefersReduced) {
          layers.forEach((item) => {
            const diff = item.target - item.current;
            if (Math.abs(diff) > 0.1) {
              item.current += diff * 0.1;
              needsMore = true;
            } else {
              item.current = item.target;
            }
            item.el.style.transform = `translate3d(0, ${item.current.toFixed(2)}px, 0)`;
          });
        }

        if (needsMore) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };

      const requestTick = () => {
        computeTargets();
        if (!rafId) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      requestTick();
      window.addEventListener('scroll', requestTick, { passive: true });
      window.addEventListener('resize', requestTick, { passive: true });
    }

    /**
     * Efek cahaya specular halus mengikuti pointer pada kartu Liquid Glass (desktop only).
     */
    initGlassPointerSpecular() {
      const isFinePointer =
        window.matchMedia && window.matchMedia('(pointer: fine)').matches;
      if (!isFinePointer) return;

      document.addEventListener(
        'pointermove',
        (event) => {
          const card = event.target.closest('.glass-interactive');
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty('--mx', `${x.toFixed(1)}%`);
          card.style.setProperty('--my', `${y.toFixed(1)}%`);
        },
        { passive: true }
      );
    }

    /**
     * Menyorot tautan aktif pada Desktop Pill Navbar & Mobile Floating Bottom Navbar.
     */
    initScrollSpy() {
      const sectionIds = ['paket', 'galeri', 'faq', 'kontak'];
      const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
      if (!sections.length || !('IntersectionObserver' in window)) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.layoutView.setActiveNav(`#${entry.target.id}`);
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  }

  AppMVC.Controller.AppController = AppController;
})(window);
