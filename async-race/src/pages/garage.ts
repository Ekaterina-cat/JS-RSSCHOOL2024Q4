import { CreateCars, UpdateCars } from "../components/actionsoncars";
import CreatePathSwitchButtons from "../components/buttonpath";
import CreateHTMLElement from "../core/htmlelement";

class CreateGarage {
    container: CreateHTMLElement;
    btnPath: CreatePathSwitchButtons;
    createMashine: CreateCars;
    updateMachine: UpdateCars;

    constructor() {
        this.container = new CreateHTMLElement('main', {class: 'main'});
        this.btnPath = new CreatePathSwitchButtons();
        this.createMashine = new CreateCars();
        this.updateMachine = new UpdateCars();
    }
    render() {
        this.container.getElement().append(this.btnPath.render(), this.createMashine.render(), this.updateMachine.render());
        document.body.append(this.container.getElement());
    }
}
export default CreateGarage;