import AppController from '../controller/controller';
import { AppView } from '../view/appView';

class App {
    private readonly controller = new AppController();
    private readonly view = new AppView();

    start() {
        const elemSources = document.querySelector('.sources');
        if (elemSources) {
            elemSources.addEventListener('click', (e) =>
                this.controller.getNews(e, (data) => this.view.drawNews(data))
            );
        }

        this.controller.getSources((data) => this.view.drawSources(data));
    }
}

export default App;
