import Button from "../../common/templates/button";
import UnorderedList, { ListItem } from "../../common/templates/input";
import { btnName } from "../../common/templates/variables";
import './options.css'


class OptionsPage{
    container: HTMLElement;
    unorderedList: UnorderedList;
    
    constructor() {
        this.container = document.createElement('section');
        this.container.className = 'section-option'
        this.unorderedList = new UnorderedList();
    }

    render() {
        const listItem = new ListItem();
        this.unorderedList.addItem(listItem);
        this.container.prepend(this.unorderedList.getElement());
        
        const buttons = [];
        for (let i = 0; i < btnName.length; i++) {
            const button = new Button();
            button.textContent = btnName[i];
            button.addClassName('btn-option')
            buttons.push(button.btn);
            this.container.append(button.btn);
        }
        
        return this.container;
    }
}

export default OptionsPage;