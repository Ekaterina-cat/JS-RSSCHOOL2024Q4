import CreateHTMLElement from "../../core/createHTMLElements";

class CreateFormSubmitDialogWindow {
    container = new CreateHTMLElement('form')
    constructor() {}
    render(): HTMLElement {
        return this.container.getElement();
    }
}

export default CreateFormSubmitDialogWindow;