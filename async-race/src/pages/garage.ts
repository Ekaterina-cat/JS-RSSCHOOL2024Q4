import CreateActionButtons from '../components/button/buttonaction';
import CreatePathSwitchButtons from '../components/button/buttonpath';
import { CreateCars, UpdateCars } from '../components/input/actionsoncars';
import CreateHTMLElement from '../core/htmlelement';
import './pages.css';

class CreateGarage {
  container: CreateHTMLElement;
  btnPath: CreatePathSwitchButtons;
  createMashine: CreateCars;
  updateMachine: UpdateCars;
  btnAction: CreateActionButtons;

  constructor() {
    this.container = new CreateHTMLElement('section', { class: 'section' });
    this.btnPath = new CreatePathSwitchButtons();
    this.createMashine = new CreateCars();
    this.updateMachine = new UpdateCars();
    this.btnAction = new CreateActionButtons();
  }
  render(): HTMLElement {
    this.container
      .getElement()
      .append(this.btnPath.render(), this.createMashine.render(), this.updateMachine.render(), this.btnAction.render());
    return this.container.getElement();
  }
}
export default CreateGarage;
