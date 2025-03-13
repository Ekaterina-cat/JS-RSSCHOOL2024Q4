class Input {
    public input: HTMLInputElement;

    constructor(type: string, placeholder: string) {
        this.input = document.createElement('input');
        this.input.type = type;
        this.input.placeholder = placeholder;
    }

    addClassName(className: string) {
        this.input.classList.add(className);
    }

    appendTo(parent: HTMLElement) {
        parent.appendChild(this.input);
    }
    setAttribute(name: string, value: string) {
        this.input.setAttribute(name, value)
    }
}

export default Input;