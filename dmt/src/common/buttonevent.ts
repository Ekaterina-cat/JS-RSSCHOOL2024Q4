import Button from "./button";
import EventEmitter from "./eventemitter";
import List from "./list";

export class ButttonEvent extends Button{
    eventEmit: EventEmitter;
    listAdd: List;
    serialNumber: number;

    constructor(eventEmitter: EventEmitter) {
        super();
        this.eventEmit = eventEmitter;
        this.listAdd = new List();
        this.serialNumber = 1;
        this.processingEventBtn();
    }
    
    private processingEventBtn() {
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
                if(elem.textContent === 'Save list to file') this.eventEmit.emit('saveList');
                if(elem.textContent === 'Start') this.eventEmit.emit('modalOrPicker');
                if(elem.textContent === 'Save list to file') this.eventEmit.emit('save');
                if(elem.textContent === 'Load list from file') this.eventEmit.emit('load');
                if(elem.textContent === 'Pastle list') this.eventEmit.emit('pastle');
            })
        })
    }
}