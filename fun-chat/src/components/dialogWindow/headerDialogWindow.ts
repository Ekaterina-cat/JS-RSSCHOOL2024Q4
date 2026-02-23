import CreateHTMLElement from '../../core/createHTMLElements';
import eventEmmiter from '../../core/event';

class CreateHeaderDialogWindow {
  container = new CreateHTMLElement('aticle', { class: 'container-message_header' });
  user = new CreateHTMLElement('label', { class: 'container-message_header-user' });
  status = new CreateHTMLElement('label', { class: 'container-message_header-status' });

  constructor() {
    eventEmmiter.on('SELECT_USER', (username: string) => {
      this.user.getElement().textContent = username;
    });
    eventEmmiter.on('STATUS_USER', (statusUser: string) => {
      this.status.getElement().textContent = statusUser;
    });
  }
  
  render(): HTMLElement {
    this.container.getElement().append(this.user.getElement(), this.status.getElement())
    return this.container.getElement();
  }
}

export default CreateHeaderDialogWindow;
