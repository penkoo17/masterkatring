/**
 * View Komponen <Badge> Opsional.
 * Hanya merender elemen lencana apabila parameter `badge` terisi.
 */
(function (global) {
  const AppMVC = (global.AppMVC = global.AppMVC || {});
  AppMVC.View = AppMVC.View || {};

  function renderBadge(badge) {
    if (!badge || !badge.trim()) {
      return '';
    }
    return `<span class="pkg-badge">${AppMVC.View.escapeHtml(badge)}</span>`;
  }

  AppMVC.View.renderBadge = renderBadge;
})(window);
