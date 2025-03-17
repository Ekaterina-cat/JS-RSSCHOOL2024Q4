import OptionsPage from "../page/options";
import Picker from "../page/picker";
import BasicPageLayout from "../../common/layout";
import { Route } from "../../common/templates/type";
import ErrorPages from "../page/error";

const routes: Route[] = [
    {
        path: '',
        component: new OptionsPage().render(),
    },
    {
        path: 'picker',
        component: new Picker().render(),
    }
]
class Routes {
    container: HTMLElement | null = null;
    errorPage: ErrorPages;
    constructor() {
        const layout = new BasicPageLayout();
        this.container = layout.render();
        this.errorPage = new ErrorPages();
        if (routes[0].component && this.container) this.container.append(routes[0].component);
        window.addEventListener('hashchange', () => {
            try {
                const hash = window.location.hash.slice(1);
                if (this.container?.firstChild) {
                    while (this.container.firstChild) {
                        this.container.removeChild(this.container.firstChild);
                    }
                }
                const activeRoute = routes.find(route => route.path === hash);
                console.log(activeRoute);
                
                if (!activeRoute || !activeRoute.component) throw new Error(`Маршрут для ${hash} не найден`);
                if (this.container) this.container.append(activeRoute.component);
            } catch (error) {
                console.error('Ошибка при обработке маршрута:', error);
                if (document.body.firstChild) {
                    while (document.body.firstChild) {
                        document.body.removeChild(document.body.firstChild);
                    }
                }
                this.errorPage.render();
            }
        });
    }
}

export default Routes;