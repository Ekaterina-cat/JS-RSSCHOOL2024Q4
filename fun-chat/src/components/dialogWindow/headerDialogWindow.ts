import CreateHTMLElement from "../../core/createHTMLElements";

class CreateHeaderDialogWindow {
    container = new CreateHTMLElement('aticle')
    constructor(){}
    render(): HTMLElement {
        return this.container.getElement()
    }
}

export default CreateHeaderDialogWindow;