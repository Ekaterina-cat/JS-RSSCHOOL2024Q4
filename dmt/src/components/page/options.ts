import Button from "../../common/templates/button";
import { btnName } from "../../common/templates/variables";


class OptionsPage{
    container: HTMLElement;
    
    constructor() {
        this.container = document.createElement('section');
    }

    render() {
        const buttons = [];
        for (let i = 0; i < btnName.length; i++) {
            const button = new Button();
            button.textContent = btnName[i];
            
            if(btnName[i] === 'Start') {
                button.btn.addEventListener('click', () => {
                    window.location.hash = 'picker';
                });
            }
            
            buttons.push(button.btn);
            this.container.append(button.btn);
        }
        
        return this.container;
    }
}

export default OptionsPage;