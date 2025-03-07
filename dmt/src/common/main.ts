import BasePage from "./templates";

class BodyPage extends BasePage {
    constructor() {
        super('main');
        this.element.className = 'main';
    }
}

export default BodyPage;