import BasePage from "./templates";

class FooterPage extends BasePage {
    constructor() {
        super('footer');
        this.element.className = 'footer';
    }
}

export default FooterPage;
