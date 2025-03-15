import OptionsPage from "../page/options";
import Picker from "../page/picker";
import BasicPageLayout from "../../common/layout";
import { Route } from "../../common/templates/type";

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
    constructor() {
        const layout = new BasicPageLayout();
        this.container = layout.render();
        if (routes[0].component && this.container) {
            this.container.append(routes[0].component);
        }
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.slice(1);
            console.log(this.container);
            
            if (this.container) {
                while (this.container.firstChild) {
                    this.container.removeChild(this.container.firstChild);
                }
            }
            const activeRoute = routes.find(route => route.path === hash);
            if (activeRoute && activeRoute.component && this.container) {
                this.container.append(activeRoute.component);
            }
        });
    }
}

export default Routes;