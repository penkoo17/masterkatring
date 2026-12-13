/**
 * Bootstrap Aplikasi MVC — aman untuk Live Server maupun buka langsung (file://)
 */
(function () {
  function bootstrap() {
    const rootEl = document.getElementById('app');
    if (!rootEl || !window.AppMVC || !window.AppMVC.Controller) return;

    const controller = new window.AppMVC.Controller.AppController(rootEl);
    controller.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
