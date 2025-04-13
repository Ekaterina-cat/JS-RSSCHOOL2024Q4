import CreateHTMLElement from "../core/createHTMLElements";
import CreateListContacts from "./createListContact";
import CreateContentDialogWindow from "./dialogWindow/contentDialogWindow";
import CreateHeaderDialogWindow from "./dialogWindow/headerDialogWindow";
import CreateFormSubmitDialogWindow from "./dialogWindow/submitDialogWindow";

class CreateContentChat {
    contentChat = new CreateHTMLElement('section', { class: 'content_chat' });
    containerContacts = new CreateHTMLElement('aside', { class: 'container_contact' });
    containerMessage = new CreateHTMLElement('article', { class: 'container_message' });
    inputSearch = new CreateHTMLElement('input', { class: 'input_search', placeholder: 'Search...' });
    listContacts = new CreateListContacts().render();
    headerContainerMessage = new CreateHeaderDialogWindow().render();
    contentContainerMessage = new CreateContentDialogWindow().render();
    formSubmitMessage = new CreateFormSubmitDialogWindow().render();
    constructor() {}
    render(): HTMLElement {
        this.containerContacts.getElement().append(this.inputSearch.getElement(), this.listContacts);
        this.containerMessage.getElement().append(this.headerContainerMessage, this.contentContainerMessage, this.formSubmitMessage);
        this.contentChat.getElement().append(this.containerContacts.getElement(), this.containerMessage.getElement());
        return this.contentChat.getElement();
    }
}

export default CreateContentChat;