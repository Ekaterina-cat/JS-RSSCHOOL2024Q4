import HTMLElementCreate from "../../common/templates/htmlelement";

class ErrorPages {
    container: HTMLElement;
    errorMessage: HTMLElementCreate;
    errorBtn: HTMLElementCreate;

    constructor() {
        this.container = document.body;
        this.errorMessage = new HTMLElementCreate('p', { class: 'error-message' }, 'Страница не найдена');
        this.errorBtn = new HTMLElementCreate('button', { class: 'error-btn' }, 'Return to the Option page');
        this.errorBtn.getElement().addEventListener('click', () => {
           window.location.hash = '';
        });
    }

    render() {
        this.container.append(this.errorMessage.element, this.errorBtn.element);
    }
}

export default ErrorPages;