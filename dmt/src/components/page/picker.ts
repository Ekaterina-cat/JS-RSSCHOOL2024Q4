import HTMLElementCreate from "../../common/templates/htmlelement";
import './picker.css'

class Picker {
    container: HTMLElement;
    btnRepeat: HTMLElementCreate;
    btnSound: HTMLElementCreate;
    label: HTMLElementCreate;
    btnPlay: HTMLElementCreate;
    strChoice: HTMLElementCreate;
    
    constructor() {
        this.container = document.createElement('section');
        this.container.className = 'section-picker';
        this.btnRepeat = new HTMLElementCreate('button', {class: 'btn btn-picker'}, 'repeat');
        this.btnSound = new HTMLElementCreate('button', {class: 'btn btn-picker'}, 'sound');
        this.label = new HTMLElementCreate('label', {class: 'btn btn-picker'});
        this.btnPlay = new HTMLElementCreate('button', {class: 'btn btn-picker'});
        this.strChoice = new HTMLElementCreate('p', {class: 'str-choise'})
    }

    render() {
        this.container.append(this.btnRepeat.getElement());
        this.container.append(this.btnSound.getElement());
        this.container.append(this.label.getElement());
        this.container.append(this.btnPlay.getElement());
        this.container.append(this.strChoice.getElement());
        return this.container;
    }
}

export default Picker;