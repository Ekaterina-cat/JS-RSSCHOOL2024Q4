import './templates.css'

class HTMLElementCreate {
    element: HTMLElement;
    constructor(tagName: string, attributes: {[key: string]: string} = {}, textContent?: string) {
        this.element = document.createElement(tagName);
        this.setAttributes(attributes);
        if(textContent) {
            this.setTextContent(textContent);
        }
    }
    setAttributes(attributes: {[key: string]: string}): void {
        for(const [key, value] of Object.entries(attributes)) {
            this.element.setAttribute(key, value);
        }
    }

    setTextContent(textContent: string): void {
        this.element.textContent = textContent;
    }

    appendTo(parent: HTMLElement) {
        parent.append(this.element);
    }

    getElement(): HTMLElement {
        return this.element;
    }
}

export default HTMLElementCreate;