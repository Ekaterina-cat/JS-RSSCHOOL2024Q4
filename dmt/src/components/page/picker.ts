import Button from "../../common/templates/button";
import { btnPicker } from "../../common/templates/variables";

class Picker {
    private container: HTMLElement;
    
    constructor(container: HTMLElement) {
        this.container = container;
    }

    render() {
        const buttons = [];
        for (let i = 0; i < btnPicker.length; i++) {
            const button = new Button();
            button.textContent = btnPicker[i];
            
            if(btnPicker[i] === 'Start') {
                button.btn.addEventListener('click', () => {
                    window.location.hash = 'picker';
                });
            }
            
            buttons.push(button.btn);
            this.container.appendChild(button.btn);
        }
        
        return this.container;
    }
}

export default Picker;