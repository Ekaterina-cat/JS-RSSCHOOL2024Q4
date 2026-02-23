import { APP_EVENTS } from '../const/appEvents';
import CreateHTMLElement from '../core/createHTMLElements';
import eventEmmiter from '../core/event';
import CreateButtonExit from './buttons/buttonExit';
import CreateButtonInfo from './buttons/buttonInfo';

class CreateHeaderChat {
  containerHeaderChat = new CreateHTMLElement('section', { class: 'header_chat' });
  contentHeaderChat = new CreateHTMLElement('article', { class: 'header_chat_content' });
  username= new CreateHTMLElement('label', { class: 'header_chat_username' });
  titleChat = new CreateHTMLElement('label', { class: 'header_chat_title' }, 'FUN CHAT');
  btnInfoChat = new CreateButtonInfo('btn-info_chat').render();
  btnExit = new CreateButtonExit().render();

  constructor() {
    eventEmmiter.on(APP_EVENTS.USER_LOGIN, (username: string) => {
      this.username.getElement().textContent = `USER: ${username}`
    });
  }

  render(): HTMLElement {
    this.contentHeaderChat.getElement().append(this.username.getElement(), this.titleChat.getElement());
    this.containerHeaderChat.getElement().append(this.contentHeaderChat.getElement(), this.btnInfoChat, this.btnExit);
    return this.containerHeaderChat.getElement();
  }
}

export default CreateHeaderChat;
