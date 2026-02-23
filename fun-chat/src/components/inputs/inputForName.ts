import CreateHTMLElement from '../../core/createHTMLElements';
import CreateInputForAutoriz from './generalInputsForAutoriz';

class CreateInputForName extends CreateInputForAutoriz {
  infoText = new CreateHTMLElement('div', { class: 'text-hint' }, 'Only latin letters. More than 4 characters');

  constructor() {
    super('input_for_name', 'Name', 'Enter a name', 'text');
    this.initializeInput();
  }

  initializeInput() {
    this.inputElem.addEventListener('input', (event) => {
      const input = event.target as HTMLInputElement;
      input.value = input.value.replace(/[^a-zA-Z\s]/g, '');
    });
    this.addFocusEventListener(this.infoText.getElement());
  }
}

export default CreateInputForName;
