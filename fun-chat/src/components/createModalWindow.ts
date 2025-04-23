import CreateHTMLElement from "../core/createHTMLElements";
import './styleModalWin.css'

class CreateModalWindow {
    modal = new CreateHTMLElement('dialog', { class: 'modal', style: 'display: none;' });
    modalContent = new CreateHTMLElement('div', { class: 'modal-content' });
    modalText = new CreateHTMLElement('span', { class: 'modal-text' }, `The application was written by Katsiaryna Dounar as part of the JavaScript/Front-end course 2024Q4 RSScholl`);
    modalBtn = new CreateHTMLElement('button', { class: 'modal-btn' }, 'Go back');
    constructor() {
        this.modalBtn.getElement().addEventListener('click', () => {
            this.modal.getElement().style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    render(): HTMLElement {
        this.modal.getElement().append(this.modalContent.getElement());
        this.modalContent.getElement().append(this.modalText.getElement(), this.modalBtn.getElement());
        return this.modal.getElement();
    }
}

export default CreateModalWindow;