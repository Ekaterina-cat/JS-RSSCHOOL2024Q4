import Button from "../../common/button";
import EventEmitter from "../../common/eventemitter";
import ListManager from "../../common/listmanager";
import './options.css'

class OptionsPage{
    container: HTMLElement;
    list: ListManager;
    btnGroup: Button;
    eventEmitter: EventEmitter;
    
    constructor() {
        this.container = document.createElement('section');
        this.container.className = 'section-option';
        this.list = new ListManager();
        this.eventEmitter = new EventEmitter();
        this.btnGroup = new Button(this.eventEmitter);

        this.eventEmitter.on('addOption', (serialNumber: number) => {
            this.list.addListItem(serialNumber);
        });
        this.eventEmitter.on('clearList', () => {
            this.list.clearList();
        });
        this.list.addListItem(1);
        this.eventEmitter.on('saveList', () => {
            this.list.getInputs();
        });
    }

    render(): HTMLElement {
        this.container.append(this.list.getListElement(), ...this.btnGroup.getElement());
        return this.container;
    }
}

export default OptionsPage;