import './templates.css'

class Button {
    public btn: HTMLButtonElement;

    constructor() {
        this.btn = document.createElement('button');
        this.btn.className = 'btn';
    }
    set textContent(content: string) {
        this.btn.textContent = content;
    }
    appendTo(parent: HTMLElement) {
        parent.appendChild(this.btn)
    }
}

export default Button;