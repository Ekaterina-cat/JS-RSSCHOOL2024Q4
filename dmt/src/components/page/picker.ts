import Button from "../../common/templates/button";
import { btnPicker } from "../../common/templates/variables";
import './picker.css'

class Picker {
    container: HTMLElement;
    
    constructor() {
        this.container = document.createElement('section');
        this.container.className = 'section-picker';
    }

    render() {
        const buttons = [];
        for (let i = 0; i < btnPicker.length; i++) {
            const button = new Button();
            button.textContent = btnPicker[i];
            button.addClassName('btn-picker');
            buttons.push(button.btn);
            this.container.appendChild(button.btn);
        }
        
        return this.container;
    }
}

export default Picker;