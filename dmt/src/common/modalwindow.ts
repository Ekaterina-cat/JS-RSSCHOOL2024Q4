import HTMLElementCreate from "./templates/htmlelement";

class ModalWindow {
    modal: HTMLElementCreate;
    modalContent: HTMLElementCreate;
    modalText: HTMLElementCreate;
    modalBtn: HTMLElementCreate;

    constructor() {
        this.modal = new HTMLElementCreate('dialog', { class: 'modal', style: 'display: none;' })
        this.modalContent = new HTMLElementCreate('div', { class: 'modal-content' });
        this.modalText = new HTMLElementCreate('p', { class: 'modal-text' }, 'Please add at least 2 valid options. An option is considered valid if its title is not empty and its weight is greater than 0');
        this.modalBtn = new HTMLElementCreate('button', { class: 'modal-btn' }, 'Close');
        this.modalBtn.getElement().addEventListener('click', () => {
            this.modal.getElement().style.display = 'none';
        });
    }

    render() {
        const modalWin = this.modal.getElement();
        modalWin.append(this.modalContent.getElement());
        this.modalContent.getElement().append(this.modalText.getElement());
        this.modalContent.getElement().append(this.modalBtn.getElement());
        return modalWin;
    }
}

export default ModalWindow;