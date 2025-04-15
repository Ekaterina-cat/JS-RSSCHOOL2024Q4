import CreateHTMLElement from "../../core/createHTMLElements";

class CreateButtonForLogin {
    buttonlogic = new CreateHTMLElement('button', { class: 'btn btn_login', disabled: 'true' }, 'LOG IN TO THE APP');
    button = this.buttonlogic.getElement() as HTMLButtonElement;

    constructor() {
        this.button.disabled = true;
        this.buttonlogic.getElement().classList.add('disabled');
    }
    
    render(): HTMLElement {
        return this.buttonlogic.getElement();
    }
}

export default CreateButtonForLogin;