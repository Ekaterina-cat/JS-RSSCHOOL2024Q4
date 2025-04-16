import CreateContentChat from '../components/createContentChat';
import CreateFooterChat from '../components/createFooterChat';
import ChatInitializerUsername from '../components/initialUsername';
import CreateHTMLElement from '../core/createHTMLElements';
import './chatPagee.css';

class CreateChatView {
  containerChatView = new CreateHTMLElement('section', { class: 'section' });
  headerForChat = new ChatInitializerUsername().initialize();
  contentChat = new CreateContentChat().render();
  footerChat = new CreateFooterChat().render();

  constructor() {}
  
  async render() {
    this.containerChatView.getElement().append(await this.headerForChat, this.contentChat, this.footerChat);
    return this.containerChatView.getElement();
  }
}

export default CreateChatView;
