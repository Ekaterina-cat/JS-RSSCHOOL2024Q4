import CreateHTMLElement from '../core/createHTMLElements';
import CreateButtonExit from './buttons/buttonExit';
import CreateButtonInfo from './buttons/buttonInfo';

class CreateHeaderChat {
  containerHeaderChat = new CreateHTMLElement('section', { class: 'header_chat' });
  contentHeaderChat = new CreateHTMLElement('article', { class: 'header_chat_content' });
  username = new CreateHTMLElement('label', { class: 'header_chat_username' }, 'USER: Katsiaryna');
  titleChat = new CreateHTMLElement('label', { class: 'header_chat_title' }, 'FUN CHAT');
  btnInfoChat = new CreateButtonInfo().render();
  btnExit = new CreateButtonExit().render();

  constructor(getUserName: string) {
    this.username = new CreateHTMLElement('label', { class: 'header_chat_username' }, `USER: ${getUserName}`);
  }

  render(): HTMLElement {
    this.contentHeaderChat.getElement().append(this.username.getElement(), this.titleChat.getElement());
    this.containerHeaderChat.getElement().append(this.contentHeaderChat.getElement(), this.btnInfoChat, this.btnExit);
    return this.containerHeaderChat.getElement();
  }
}

export default CreateHeaderChat;
