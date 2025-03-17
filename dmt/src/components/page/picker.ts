import CanvasElement from "../../common/canvas";
import HTMLElementCreate from "../../common/templates/htmlelement";
import './picker.css'

class Picker {
    container: HTMLElement;
    btnRepeat: HTMLElementCreate;
    btnSound: HTMLElementCreate;
    label: HTMLElementCreate;
    btnPlay: HTMLElementCreate;
    strChoice: HTMLElementCreate;
    canvas: CanvasElement;
    
    constructor() {
        this.container = document.createElement('section');
        this.container.className = 'section-picker';
        this.btnRepeat = new HTMLElementCreate('button', {class: 'btn btn-picker'}, 'repeat');
        this.btnRepeat.getElement().addEventListener('click', () => {
            window.location.hash = '';
        })
        this.btnSound = new HTMLElementCreate('button', {class: 'btn btn-picker'}, 'sound');
        this.label = new HTMLElementCreate('label', {class: 'btn btn-picker'});
        this.btnPlay = new HTMLElementCreate('button', {class: 'btn btn-picker'});
        this.strChoice = new HTMLElementCreate('p', {class: 'str-choise'});
        this.canvas = new CanvasElement();
    }

    render() {
        this.container.append(this.btnRepeat.getElement(), this.btnSound.getElement(), this.label.getElement(), this.btnPlay.getElement(), this.strChoice.getElement(), this.canvas.render());
        return this.container;
    }
}

export default Picker;