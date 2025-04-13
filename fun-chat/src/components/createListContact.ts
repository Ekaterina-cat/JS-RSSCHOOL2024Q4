import CreateHTMLElement from "../core/createHTMLElements";

class CreateListContacts {
    listContacts = new CreateHTMLElement('ul', { class: 'list_contacts' });
    constructor(){}
    render(): HTMLElement{
        return this.listContacts.getElement();
    }
}

export default CreateListContacts;