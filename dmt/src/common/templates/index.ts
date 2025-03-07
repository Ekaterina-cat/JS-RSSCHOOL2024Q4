class BasePage {
    protected element: HTMLElement;
    protected tagName: string;

    constructor(tagName: string) {
        this.tagName = tagName;
        this.element = document.createElement(tagName);
    }

    render() {
        document.body.appendChild(this.element);
    }
}

export default BasePage;