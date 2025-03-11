import BasicPageLayout from "../../common/layout";
import BodyPage from "../../common/main";
import Button from "../../common/templates/button";
import { btnName } from "../../common/templates/variables";

class OptionsPage extends BasicPageLayout{
    protected bodyPage: BodyPage;

    constructor() {
        super();
        this.bodyPage = new BodyPage();
    }
    render() {
        console.log(this.headerPage);
        
        super.render();
        const bodyElement = this.bodyPage.render();
        for (let i = 0; i < btnName.length; i++) {
            const button = new Button();
            button.textContent = btnName[i];
            this.bodyPage.appendContent(button.btn);
        }
        this.headerPage.afterElement(bodyElement);
    }
}

export default OptionsPage;