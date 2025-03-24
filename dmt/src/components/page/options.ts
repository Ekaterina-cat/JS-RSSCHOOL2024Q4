import { ButttonEvent } from "../../common/buttonevent";
import EventEmitter from "../../common/eventemitter";
import { ListManager } from "../../common/listmanager";
import { ModalWindowPastel } from "../../common/modalpastel";
import ModalWindow from "../../common/modalwindow";
import { OptionsPageEvent } from "../../common/optionPageEvent";
import './options.css'

class OptionsPage{
    container: HTMLElement;
    list: ListManager;
    btnGroup: ButttonEvent;
    eventEmitter: EventEmitter;
    modalWin: ModalWindow;
    modalPastel: ModalWindowPastel;
    eventManager: OptionsPageEvent;

    constructor() {
        this.container = document.createElement('section');
        this.container.className = 'section-option';
        this.list = new ListManager();
        this.eventEmitter = new EventEmitter();
        this.btnGroup = new ButttonEvent(this.eventEmitter);
        this.modalWin = new ModalWindow();
        this.modalPastel = new ModalWindowPastel();
        
        this.eventManager = new OptionsPageEvent(this);
    }

    public render(): HTMLElement {
        this.container.append(this.list.getListElement(), ...this.btnGroup.getElement());
        return this.container;
    }
}

export default OptionsPage;