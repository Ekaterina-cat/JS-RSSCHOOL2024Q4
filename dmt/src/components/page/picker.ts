import CanvasElement from "../../common/canvas";
import CanvasSector from "../../common/canvassector";
import HTMLElementCreate from "../../common/templates/htmlelement";
import './picker.css'

class Picker {
    container: HTMLElement;
    btnRepeat: HTMLElementCreate;
    btnSound: HTMLElementCreate;
    label: HTMLElementCreate;
    textTime: HTMLElementCreate;
    inputTime: HTMLElementCreate;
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
        this.textTime = new HTMLElementCreate('p', {class: 'text'}, 'Time');
        this.inputTime = new HTMLElementCreate('input', {type: 'number', class: 'picker-input-time', value: '16'}, '16')
        this.btnPlay = new HTMLElementCreate('button', {class: 'btn btn-picker'});
        this.strChoice = new HTMLElementCreate('p', {class: 'str-choise'});
        this.canvas = new CanvasSector();
    }

    render() {
        this.label.getElement().append(this.textTime.getElement(), this.inputTime.getElement())
        this.container.append(this.btnRepeat.getElement(), this.btnSound.getElement(), this.label.getElement(), this.btnPlay.getElement(), this.strChoice.getElement(), this.canvas.render());
        return this.container;
    }
}

export default Picker;