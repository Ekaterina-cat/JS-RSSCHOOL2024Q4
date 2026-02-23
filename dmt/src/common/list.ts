import HTMLElementCreate from "./templates/htmlelement";

class List {
    list: HTMLElementCreate;

    constructor() {
        this.list = new HTMLElementCreate('ul', { class: 'list' });
    }

    public addListItem(serialNumber: number, inputText: string, inputNumber: string, label:string = `#${serialNumber}`): void {
        const newLi = new HTMLElementCreate('li', { class: 'item' });
        const labelValue = label || `#${serialNumber}`;
        const inputValue = inputText || '';
        const newLabel = new HTMLElementCreate('label', { class: 'label', for: `option-${serialNumber}` }, labelValue);
        const newInputText = new HTMLElementCreate('input', { type: 'text', class: 'input-text', id: `option-${serialNumber}`, placeholder: 'Title', value: inputValue, autocomplete: "off" });
        const newInputNum = new HTMLElementCreate('input', { type: 'number', class: 'input-number', placeholder: 'Weight', value: inputNumber });
        const newBtnDel = new HTMLElementCreate('button', { class: 'btn btn-del' }, 'Delete');

        newBtnDel.getElement().addEventListener('click', () => {
            newLi.getElement().remove();
        })

        newLi.getElement().append(newLabel.getElement(), newInputText.getElement(), newInputNum.getElement(), newBtnDel.getElement());
        this.list.getElement().append(newLi.getElement());
    }
    public getListElement(): HTMLElement {
        return this.list.getElement();
    }
    public clearList(): void {
        const ulChild = this.list.getElement();
        while (ulChild.firstChild) {
            ulChild.removeChild(ulChild.firstChild);
        }
    }
}

export default List;