import CreatePathSwitchButtons from "../components/buttonpath";
import CreateHTMLElement from "../core/htmlelement";

class CreateWinners {
    container: CreateHTMLElement;
    btnPath: CreatePathSwitchButtons;

    constructor() {
        this.container = new CreateHTMLElement('main', {class: 'main'});
        this.btnPath = new CreatePathSwitchButtons();
    }
    render() {
        this.container.getElement().append(this.btnPath.render());
        document.body.append(this.container.getElement());
    }
}
export default CreateWinners;