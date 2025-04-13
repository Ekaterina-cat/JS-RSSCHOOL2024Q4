import CreateHTMLElement from "../../core/createHTMLElements";

class CreateButtonInfo {
    buttonlogic = new CreateHTMLElement('button', { class: 'btn btn_info' }, 'INFORMATION');
    
    render(): HTMLElement {
        return this.buttonlogic.getElement();
    }
}

export default CreateButtonInfo;