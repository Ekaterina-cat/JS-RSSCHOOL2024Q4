import CreateContentChat from "../components/createContentChat";
import CreateFooterChat from "../components/createFooterChat";
import CreateHeaderChat from "../components/createHeaderChat";
import CreateHTMLElement from "../core/createHTMLElements";
import './chatPagee.css';

class CreateChatView {
    containerChatView = new CreateHTMLElement('main', { class: 'main' });
    headerForChat = new CreateHeaderChat().render();
    contentChat = new CreateContentChat().render();
    footerChat = new CreateFooterChat().render();

    constructor(){}
    render() {
        this.containerChatView.getElement().append(this.headerForChat, this.contentChat, this.footerChat);
        return this.containerChatView.getElement();
    }
}

export default CreateChatView;