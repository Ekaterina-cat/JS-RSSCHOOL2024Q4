import HTMLElementCreate from "./templates/htmlelement";

class FooterPage {
    footer: HTMLElementCreate;

    constructor() {
        this.footer = new HTMLElementCreate('footer', {class: 'footer'})
    }
    public render() {
        const footerElement = this.footer.getElement();
        document.body.append(footerElement);
        return footerElement;
    }
}

export default FooterPage;
