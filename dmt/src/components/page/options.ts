import HTMLElementCreate from "../../common/templates/htmlelement";
import { btnName } from "../../common/templates/variables";
import './options.css'

class OptionsPage{
    container: HTMLElement;
    list: HTMLElementCreate;
    li: HTMLElementCreate;
    label: HTMLElementCreate;
    inputText: HTMLElementCreate;
    inputNum: HTMLElementCreate
    btnDel: HTMLElementCreate;
    btn: HTMLElementCreate[];
    
    constructor() {
        this.container = document.createElement('section');
        this.container.className = 'section-option';
        this.list = new HTMLElementCreate('ul', {class: 'list'});
        this.li = new HTMLElementCreate('li', {class: 'item'});
        this.label = new HTMLElementCreate('label', {class: 'label'})
        this.inputText = new HTMLElementCreate('input', {type: 'text', class: 'input-text', placeholder: 'Title'});
        this.inputNum = new HTMLElementCreate('input', {type: 'number', class: 'input-number', placeholder: 'Weight'})
        this.btnDel = new HTMLElementCreate('button', {class: 'btn btn-del'}, 'Delete');
        this.btn = btnName.map(btnData =>
            new HTMLElementCreate('button', { class: btnData.class }, btnData.textContent)
        );
    }

    render(): HTMLElement {
        this.li.getElement().append(this.label.getElement());
        this.li.getElement().append(this.inputText.getElement());
        this.li.getElement().append(this.inputNum.getElement());
        this.li.getElement().append(this.btnDel.getElement());
        this.list.getElement().append(this.li.getElement());
        this.container.append(this.list.getElement());
        this.btn.forEach(button => {
            this.container.append(button.getElement());
        });
        return this.container;
    }
}

export default OptionsPage;