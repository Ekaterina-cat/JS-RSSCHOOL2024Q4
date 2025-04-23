import CreateHTMLElement from '../../core/createHTMLElements';
import eventEmmiter from '../../core/event';

class CreateFormSubmitDialogWindow {
  container = new CreateHTMLElement('form', { class: 'container-message_submit' });
  inputField = new CreateHTMLElement('textarea', { class: 'dialog-input-field', placeholder: 'Your message...' });
  btnToSendMesasage = new CreateHTMLElement('button', { class: 'btn btn-send' }, 'SEND');

  constructor() {
    const inputTextarea = this.inputField.getElement() as HTMLInputElement;
    const btnSend = this.btnToSendMesasage.getElement() as HTMLButtonElement;
    inputTextarea.disabled = true;
    this.inputField.getElement().classList.add('disabled-input');
    btnSend.disabled = true;
    this.btnToSendMesasage.getElement().classList.add('disabled');
    inputTextarea.addEventListener('input', () => {
      if (inputTextarea.value.length > 0) {
        btnSend.disabled = false;
        this.btnToSendMesasage.getElement().classList.remove('disabled');
      } else {
        btnSend.disabled = true;
        this.btnToSendMesasage.getElement().classList.add('disabled');
      }
    });
    eventEmmiter.on('REMOVE_DISABLED_BTN', () => {
      (this.inputField.getElement() as HTMLInputElement).disabled = false;
      this.inputField.getElement().classList.remove('disabled-input');
    });
    eventEmmiter.on('CLEAR_INPUT_AND_DISABLE_BTN', () => {
      inputTextarea.value = '';
      inputTextarea.disabled = true;
      this.inputField.getElement().classList.add('disabled-input');
      btnSend.disabled = true;
      this.btnToSendMesasage.getElement().classList.add('disabled');
    });
  }
  
  render(): HTMLElement {
    this.container.getElement().append(this.inputField.getElement(), this.btnToSendMesasage.getElement());
    return this.container.getElement()
  }
}

export default CreateFormSubmitDialogWindow;
