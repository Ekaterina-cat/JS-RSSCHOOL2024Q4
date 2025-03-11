class ListItem {
    private li: HTMLLIElement;

    constructor() {
        this.li = document.createElement('li');
    }
    addClass(className: string): void {
        this.li.classList.add(className);
    }

    getElement(): HTMLElement {
        return this.li;
    }

}
class UnorderedList {
    private ul: HTMLUListElement;

    constructor() {
        this.ul = document.createElement('ul');
    }
    
    addItem(item: ListItem): void {
        this.ul.appendChild(item.getElement());
    }

    getElement(): HTMLUListElement {
        return this.ul;
    }
}

export default UnorderedList;