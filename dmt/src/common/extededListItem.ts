import Button from "./templates/button";
import Input from "./templates/input";
import Label from "./templates/label";
import { ListItem } from "./templates/list";

export class ExtendedListItem extends ListItem {
    constructor() {
        super();
        const label = new Label('#1');
        label.addClassName('label');
        label.appendTo(this.getElement());
        const input1 = new Input('text', 'Title');
        input1.appendTo(this.getElement());
        label.setAttribute('for', `option-1`);
        input1.setAttribute('id', `optin-1`);
        input1.addClassName('input-text');

        const input2 = new Input('number', 'Weight');
        input2.appendTo(this.getElement());
        input2.addClassName('input-number')
        const button = new Button();
        button.addClassName('btn-del')
        button.textContent = 'Delete';
        button.appendTo(this.getElement());
    }
}

export default ExtendedListItem;