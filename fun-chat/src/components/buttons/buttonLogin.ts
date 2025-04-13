import CreateHTMLElement from "../../core/createHTMLElements";

class CreateButtonForLogin {
    buttonlogic = new CreateHTMLElement('button', { class: 'btn btn_login', disabled: String(true) }, 'LOG IN TO THE APP');

    constructor() {
        this.buttonlogic.getElement().classList.add('disabled');
    }
    
    render(): HTMLElement {
        return this.buttonlogic.getElement();
    }
}

export default CreateButtonForLogin;