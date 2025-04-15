import CreateHTMLElement from "../../core/createHTMLElements";
import CreateInputForAutoriz from "./generalInputsForAutoriz";

class CreateInputForPassword extends CreateInputForAutoriz {
    infoText = new CreateHTMLElement('div', { class: 'text-hint', type: 'password', name: 'password' }, 'Latin letters and number. More than 4 characters');

    constructor() {
        super('input_for_password', 'Password', 'Enter the password');
        (this.inputElem as HTMLInputElement).disabled = true;
        this.inputElem.classList.add('disabled-input');
        this.initializeInput();
    }

    initializeInput() {
        this.inputElem.addEventListener('input', (event) => {
            const input = event.target as HTMLInputElement;
            input.value = input.value.replace(/[^a-zA-Z0-9\s]/g, '');
        });

        this.addFocusEventListener(this.infoText.getElement());
    }

    async getValue() {
        const value = await super.getValue();
        return value;
    }
}

export default CreateInputForPassword;