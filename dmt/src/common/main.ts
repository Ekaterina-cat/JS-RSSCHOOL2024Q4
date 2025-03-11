import BasePage from "./templates";

class BodyPage extends BasePage {
    constructor() {
        super('main');
        this.element.className = 'main';
    }
    
    render(): HTMLElement {
        return this.element;
    }

    appendContent(content: HTMLElement) {
        this.element.appendChild(content);
    }
}

export default BodyPage;