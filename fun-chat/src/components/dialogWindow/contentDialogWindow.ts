import CreateHTMLElement from "../../core/createHTMLElements";

class CreateContentDialogWindow {
    container = new CreateHTMLElement('article')
    constructor() {}
    render(): HTMLElement {
        return this.container.getElement();
    }
}

export default CreateContentDialogWindow;