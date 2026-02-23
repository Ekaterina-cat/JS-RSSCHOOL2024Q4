
import HTMLElementCreate from "./templates/htmlelement";
import { btnName } from "./templates/variables";

class Button {
    btn: HTMLElementCreate[];

    constructor() {
        this.btn = btnName.map(btnData =>
            new HTMLElementCreate('button', { class: btnData.class }, btnData.textContent)
        );
    }

    public getElement(): HTMLElement[]{
        return this.btn.map(button => button.getElement());
    }
}

export default Button;