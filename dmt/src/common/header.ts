import './layout.css';
import HTMLElementCreate from './templates/htmlelement';

class HeaderPage {
    header: HTMLElementCreate;
    h1: HTMLElementCreate;

    constructor() {
        this.header = new HTMLElementCreate('header', {class: 'header'});
        this.h1 = new HTMLElementCreate('h1', {class: 'header-title'}, 'Decision Making Tool')
    }
    public render() {
        this.h1.appendTo(this.header.getElement());
        const headerElement = this.header.getElement();
        document.body.append(headerElement);
        return headerElement;
    }
}

export default HeaderPage;