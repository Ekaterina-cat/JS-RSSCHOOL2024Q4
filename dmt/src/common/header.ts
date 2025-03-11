import BasePage from "./templates";
import './header.css';

class HeaderPage extends BasePage {
    constructor() {
        super('header');
        this.element.className = 'header';
        this.createHeaderTitle();
    }

    createHeaderTitle() {
        const headerTitle = document.createElement('h1');
        headerTitle.className = 'header-title';
        headerTitle.textContent = 'Decision Making Tool';
        this.element.appendChild(headerTitle);
    }

    afterElement(content: HTMLElement) {
        this.element.after(content)
    }
}

export default HeaderPage;