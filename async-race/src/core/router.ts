import { routes } from '../components/varitable';

class Routes {
  container: HTMLElement | null = null;
  constructor() {
    this.container = document.createElement('main');
    if (routes[0].component && this.container) this.container.append(routes[0].component);
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.slice(1);
        if (this.container?.firstChild) {
          while (this.container.firstChild) {
            this.container.removeChild(this.container.firstChild);
          }
        }
        const activeRoute = routes.find((route) => route.path === hash);
        if (!activeRoute || !activeRoute.component) throw new Error(`Маршрут для ${hash} не найден`);
        if (this.container) this.container.append(activeRoute.component);
    });
  }
}

export default Routes;
