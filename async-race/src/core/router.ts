import { Route } from '../components/type';
import { fetchRoutes } from '../components/varitable';

class Routes {
  container: HTMLElement | null = null;
  private activeComponent: HTMLElement | null = null;
  routes: Route[] = [];

  constructor() {
    this.container = document.createElement('main');
    this.initialRoutes();
  }

  private async initialRoutes(): Promise<void> {
    this.routes = await fetchRoutes();
    if (!this.container) return;
    if (this.routes[0]?.component && this.container) {
      this.container.append(this.routes[0].component);
    }
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.slice(1);
      if (this.container?.firstChild) {
        while (this.container.firstChild) {
          this.container.removeChild(this.container.firstChild);
        }
      }
      const activeRoute = this.routes.find((route) => route.path === hash);
      if (!activeRoute || !activeRoute.component) throw new Error(`Маршрут для ${hash} не найден`);
      this.activeComponent = activeRoute.component;
      if (this.container) this.container.append(this.activeComponent);
    });
  }
}

export default Routes;
