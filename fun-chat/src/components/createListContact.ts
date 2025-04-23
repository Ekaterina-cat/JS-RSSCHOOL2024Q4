import { APP_EVENTS } from '../const/appEvents';
import CreateHTMLElement from '../core/createHTMLElements';
import eventEmmiter from '../core/event';

class CreateListContacts {
  listContacts = new CreateHTMLElement('ul', { class: 'list_contacts' });

  constructor() {
    eventEmmiter.on(APP_EVENTS.USER_INACTIVE, (allContacts: any) => {
      allContacts.forEach((contact: any) => {
        const listItem = new CreateHTMLElement('li', { class: 'list_contacts-item' });
        listItem.getElement().classList.add('item_inactive');
        listItem.getElement().textContent = `${contact.login}`; 
        this.listContacts.getElement().append(listItem.getElement());
      });
    });
  }
  
  render(): HTMLElement {
    return this.listContacts.getElement();
  }
}

const listAllContacts = new CreateListContacts();

export default listAllContacts;
