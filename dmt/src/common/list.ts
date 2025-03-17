import HTMLElementCreate from "./templates/htmlelement";

class List {
    list: HTMLElementCreate;

    constructor() {
        this.list = new HTMLElementCreate('ul', { class: 'list' });
    }

    addListItem(serialNumber: number): void {
        const newLi = new HTMLElementCreate('li', { class: 'item' });
        const newLabel = new HTMLElementCreate('label', { class: 'label', for: `option-${serialNumber}` }, `#${serialNumber}`);
        const newInputText = new HTMLElementCreate('input', { type: 'text', class: 'input-text', id: `option-${serialNumber}`, placeholder: 'Title', value: '', autocomplete: "off" });
        const newInputNum = new HTMLElementCreate('input', { type: 'number', class: 'input-number', placeholder: 'Weight', value: '' });
        const newBtnDel = new HTMLElementCreate('button', { class: 'btn btn-del' }, 'Delete');

        newBtnDel.getElement().addEventListener('click', () => {
            newLi.getElement().remove();
        })

        newLi.getElement().append(newLabel.getElement(), newInputText.getElement(), newInputNum.getElement(), newBtnDel.getElement());
        this.list.getElement().append(newLi.getElement());
    }
    getListElement(): HTMLElement {
        return this.list.getElement();
    }
    clearList(): void {
        const ulChild = this.list.getElement();
        while (ulChild.firstChild) {
            ulChild.removeChild(ulChild.firstChild);
        }
    }
    checklist() {
        const arr = this.list.element.children;
        const data: { [key: string]: string }[] = [];
        Array.from(arr).forEach(elem => {
            const itemData: { [key: string]: string } = {};
            Array.from(elem.children).forEach(i => {
                if ((i instanceof HTMLInputElement) && i.value.length !== 0) {
                    itemData[i.className] = i.value;
                }
            });
            if(Object.keys(itemData).length >= 2) data.push(itemData);
            console.log(data);
        });
        return data;
    }
}

export default List;