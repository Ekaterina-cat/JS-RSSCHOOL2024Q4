import { routes } from '../components/varitable';

class Routes {
  container: HTMLElement | null = null;
  private activeComponent: HTMLElement | null = null;

  constructor() {
    this.container = document.createElement('main');
    this.initialRoutes();
  }

  private async initialRoutes() {
    if (!this.container) return;
    if (routes[0].component && this.container) this.container.append(routes[0].component);
    window.addEventListener('hashchange', async () => {
      const hash = window.location.hash.slice(1);
      if (this.container?.firstChild) {
        while (this.container.firstChild) {
          this.container.removeChild(this.container.firstChild);
        }
      }
      const activeRoute = routes.find((route) => route.path === hash);
      if (!activeRoute || !activeRoute.component) throw new Error(`Маршрут для ${hash} не найден`);
      this.activeComponent = activeRoute.component;
      if (this.container) this.container.append(this.activeComponent);
    });
  }
}

export default Routes;
