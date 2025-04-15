import CreateHTMLElement from "../core/createHTMLElements";
import './styleModalWin.css'

class CreateModalWindow {
    modal = new CreateHTMLElement('dialog', { class: 'modal', style: 'display: none;' });
    modalContent = new CreateHTMLElement('div', { class: 'modal-content' });
    modalText = new CreateHTMLElement('span', { class: 'modal-text' }, `For authorization:
        1. The Name field must contain only Latin characters,
        2. The Password field must contain Latin characters or numbers, or Latin characters and numbers0`);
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