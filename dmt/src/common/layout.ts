import FooterPage from "./footer";
import HeaderPage from "./header";
import './layout.css'

class BasicPageLayout {
    protected headerPage: HeaderPage;
    container: HTMLElement;
    private footerPage: FooterPage;

    constructor() {
        this.headerPage = new HeaderPage();
        this.container = document.createElement('main');
        this.footerPage = new FooterPage();
    }

    public render() {
        document.body.append(this.headerPage.render());
        document.body.append(this.container);
        setTimeout(() => {           
            document.body.append(this.footerPage.render());
        }, 1);
        return this.container;
    }
}

export default BasicPageLayout;
