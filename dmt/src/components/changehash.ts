import BasicPageLayout from "../common/layout";
import BodyPage from "../common/main";
import OptionsPage from "./page/options";

class ChangeHash extends BasicPageLayout {
    protected bodyPage: BodyPage;
    
    constructor() {
        super();
        this.bodyPage = new BodyPage();
        window.addEventListener("hashchange", () => {
          const hash =  window.location.hash.slice(1);
          this.bodyPage.appendContent(new OptionsPage().render())
        })
    }

    render() {
        super.render();
        const bodyElement = this.bodyPage.render();
        const optionsPage = new OptionsPage(bodyElement);
        const filledBodyElement = optionsPage.render();
        this.headerPage.afterElement(filledBodyElement);
        return filledBodyElement;
    }
}

export default ChangeHash;
  