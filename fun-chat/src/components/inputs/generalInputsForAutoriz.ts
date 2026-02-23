import CreateHTMLElement from '../../core/createHTMLElements';

class CreateInputForAutoriz {
  blockEnterName: CreateHTMLElement;
  input: CreateHTMLElement;
  nameLabel: CreateHTMLElement;
  inputElem: HTMLInputElement;

  constructor(class_input: string, nameLabel: string, textPlaceholder: string, nameType: string) {
    this.blockEnterName = new CreateHTMLElement('div', { class: 'block_enter' });
    this.input = new CreateHTMLElement('input', { class: `input ${class_input}`, placeholder: textPlaceholder, type: nameType });
    this.nameLabel = new CreateHTMLElement('label', { class: 'name_label' }, nameLabel);
    this.inputElem = this.input.getElement() as HTMLInputElement;
  }

  addFocusEventListener(infoText: HTMLElement) {
    this.inputElem.addEventListener('focus', () => {
      infoText.style.display = 'block';
      this.blockEnterName.getElement().append(infoText);
    });

    this.inputElem.addEventListener('blur', () => {
      infoText.style.display = 'none';
    });
  }

  render(): HTMLElement {
    this.blockEnterName.getElement().append(this.nameLabel.getElement(), this.input.getElement());
    return this.blockEnterName.getElement();
  }
}

export default CreateInputForAutoriz;
