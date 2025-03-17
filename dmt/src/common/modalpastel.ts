import ModalWindow from "./modalwindow";
import HTMLElementCreate from "./templates/htmlelement";
import { modalPastel } from "./templates/variables";

class ModalWindowPastel extends ModalWindow {
    modalBtn2: HTMLElementCreate;
    constructor() {
        super();
        this.modal = this.modal;
        this.modalContent = new HTMLElementCreate('div', { class: 'modal-content' });
        this.modalText = new HTMLElementCreate('textarea', { class: 'modal-text', rows: '12', cols: '64', placeholder: `${modalPastel}`, name: 'table' });
        this.modalBtn = new HTMLElementCreate('button', { class: 'modal-btn' }, 'Cansel');
        this.modalBtn2 = new HTMLElementCreate('button', { class: 'modal-btn' }, 'Confirm');
        this.modalBtn.getElement().addEventListener('click', () => {
            this.removeModal();
            this.handleConfirm();
        });
        this.modalBtn2.getElement().addEventListener('click', () => {
            this.removeModal();
            this.handleConfirm();
        });
    }

    render() {
        const modalWin = this.modal.getElement();
        modalWin.append(this.modalContent.getElement());
        this.modalContent.getElement().append(this.modalText.getElement(), this.modalBtn.getElement(), this.modalBtn2.getElement());
        return modalWin;
    }

    removeModal(): void {
        const modalWin = this.modal.getElement();
        modalWin.remove();
    }
    handleConfirm(): void {
        const textareaElement = this.modalText.getElement() as HTMLTextAreaElement;
        textareaElement.value = ''
    }
}

export default ModalWindowPastel;