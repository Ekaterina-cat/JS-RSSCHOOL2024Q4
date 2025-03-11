import FooterPage from "./footer";
import HeaderPage from "./header";
import BodyPage from "./main";

class BasicPageLayout {
    protected headerPage: HeaderPage;
    protected bodyPage: BodyPage;
    private footerPage: FooterPage;

    constructor() {
        this.headerPage = new HeaderPage();
        this.bodyPage = new BodyPage();
        this.footerPage = new FooterPage();
    }

    render() {
        this.headerPage.render();
        this.bodyPage.render();
        this.footerPage.render();
    }
}

export default BasicPageLayout;
