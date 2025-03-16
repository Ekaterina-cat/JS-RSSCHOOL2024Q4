import EventEmitter from "./eventemitter";
import List from "./list";
import HTMLElementCreate from "./templates/htmlelement";
import { btnName } from "./templates/variables";

class Button {
    btn: HTMLElementCreate[];
    eventEmit: EventEmitter;
    listAdd: List;
    serialNumber: number    

    constructor(eventEmitter: EventEmitter) {
        this.btn = btnName.map(btnData =>
            new HTMLElementCreate('button', { class: btnData.class }, btnData.textContent)
        );
        this.eventEmit = eventEmitter;
        this.listAdd = new List();
        this.serialNumber = 1;
        this.processingEventBtn();
    }
    
    processingEventBtn() {
        this.btn.forEach(button => {
            const elem = button.getElement();
            elem.addEventListener('click', () => {
                if(elem.textContent === 'Add Option') {
                    this.serialNumber += 1
                    this.eventEmit.emit('addOption', this.serialNumber);
                }
                if(elem.textContent === 'Clear list') {
                    this.serialNumber = 0;
                    this.eventEmit.emit('clearList');
                }
                if(elem.textContent === 'Save list to file') {
                    this.eventEmit.emit('saveList');
                }
                if(elem.textContent === 'Start') {
                    this.eventEmit.emit('modalOrPicker');
                }
                if(elem.textContent === 'Save list to file') {
                    this.eventEmit.emit('save');
                }
                if(elem.textContent === 'Load list from file') {
                    this.eventEmit.emit('load');
                }
                if(elem.textContent === 'Pastle list') {
                    this.eventEmit.emit('pastle');
                }
            })
        })
    }

    getElement(): HTMLElement[]{
        return this.btn.map(button => button.getElement());
    }
}

export default Button;