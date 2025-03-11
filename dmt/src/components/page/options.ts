import Button from "../../common/templates/button";
import { btnName } from "../../common/templates/variables";

const buttons = [
    {
        onclick: () => {window.location.hash = 'picker'},
        title: 'start';
    }
]


class OptionsPage {
    private container: HTMLElement;
    
    constructor(container: HTMLElement) {
        this.container = container;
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
            this.container.appendChild(button.btn);
        }
        
        return this.container;
    }
}

export default OptionsPage;