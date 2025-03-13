class Label {
    public label: HTMLLabelElement;

    constructor(text: string) {
        this.label = document.createElement('label');
        this.label.textContent = text;
    }

    addClassName(className: string) {
        this.label.classList.add(className);
    }

    appendTo(parent: HTMLElement) {
        parent.appendChild(this.label);
    }
    
    setAttribute(name: string, value: string) {
        this.label.setAttribute(name, value)
    }
}

export default Label;