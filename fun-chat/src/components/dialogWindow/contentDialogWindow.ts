import CreateHTMLElement from '../../core/createHTMLElements';

class CreateContentDialogWindow {
  container = new CreateHTMLElement('article', { class: 'container-message_info' });
  labelContainerMessage = new CreateHTMLElement('label', { class: 'container-message_info_text' }, 'Select a user to send a message');

  constructor() {}
  
  render(): HTMLElement {
    this.container.getElement().append(this.labelContainerMessage.getElement());
    return this.container.getElement();
  }
}

export default CreateContentDialogWindow;
