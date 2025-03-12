import './templates.css'

export class ListItem {
    private li: HTMLLIElement;

    constructor() {
        this.li = document.createElement('li');
        this.li.className = 'item'
    }
    getElement(): HTMLElement {
        return this.li;
    }

}
class UnorderedList {
    private ul: HTMLUListElement;

    constructor() {
        this.ul = document.createElement('ul');
        this.ul.className = 'list';
    }
    
    addItem(item: ListItem): void {
        this.ul.appendChild(item.getElement());
    }

    getElement(): HTMLUListElement {
        return this.ul;
    }
}

export default UnorderedList;