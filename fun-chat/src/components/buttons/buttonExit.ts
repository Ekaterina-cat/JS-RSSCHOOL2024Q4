import CreateHTMLElement from "../../core/createHTMLElements";

class CreateButtonExit {
    buttonExit = new CreateHTMLElement('button', { class: 'btn btn_exit' }, 'EXIT');
    
    render(): HTMLElement {
        return this.buttonExit.getElement();
    }
}

export default CreateButtonExit;