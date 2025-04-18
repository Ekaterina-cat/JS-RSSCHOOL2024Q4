import CreateHTMLElement from '../../core/createHTMLElements';

class CreateHeaderDialogWindow {
  container = new CreateHTMLElement('aticle', { class: 'container-message_header' });

  constructor() {}
  
  render(): HTMLElement {
    return this.container.getElement();
  }
}

export default CreateHeaderDialogWindow;
