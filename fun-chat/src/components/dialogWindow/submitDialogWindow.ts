import CreateHTMLElement from '../../core/createHTMLElements';

class CreateFormSubmitDialogWindow {
  container = new CreateHTMLElement('form', { class: 'container-message_submit' });
  inputField = new CreateHTMLElement('textarea', { class: 'dialog-input-field', placeholder: 'Your message...' });
  btnToSendMesasage = new CreateHTMLElement('button', { class: 'btn btn-send' }, 'SEND');

  constructor() {}
  
  render(): HTMLElement {
    this.container.getElement().append(this.inputField.getElement(), this.btnToSendMesasage.getElement());
    return this.container.getElement()
  }
}

export default CreateFormSubmitDialogWindow;
