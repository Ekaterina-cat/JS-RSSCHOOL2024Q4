import CreateHTMLElement from "../../core/createHTMLElements";

class CreateInputForAutoriz {
    blockEnterName: CreateHTMLElement;
    inputForName: CreateHTMLElement;
    nameLabel: CreateHTMLElement;

    constructor(class_input: string, nameLabel: string, textPlaceholder: string) {
    this.blockEnterName = new CreateHTMLElement('div', { class: 'block_enter' });
    this.inputForName = new CreateHTMLElement('input', { class: `input ${class_input}`, placeholder: `${textPlaceholder}` });
    this.nameLabel = new CreateHTMLElement('label', { class: 'name_label' }, nameLabel);

    }

    render(): HTMLElement {
        this.blockEnterName.getElement().append(this.nameLabel.getElement(), this.inputForName.getElement());
        return this.blockEnterName.getElement();
    }
}

export default CreateInputForAutoriz;