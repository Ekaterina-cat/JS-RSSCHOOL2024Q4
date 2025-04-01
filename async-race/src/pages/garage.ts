import { CreateCars, UpdateCars } from '../components/actionsoncars';
import CreateActionButtons from '../components/buttonaction';
import CreatePathSwitchButtons from '../components/buttonpath';
import CreateHTMLElement from '../core/htmlelement';
import './pages.css';

class CreateGarage {
  container: CreateHTMLElement;
  btnPath: CreatePathSwitchButtons;
  createMashine: CreateCars;
  updateMachine: UpdateCars;
  btnAction: CreateActionButtons;

  constructor() {
    this.container = new CreateHTMLElement('main', { class: 'main' });
    this.btnPath = new CreatePathSwitchButtons();
    this.createMashine = new CreateCars();
    this.updateMachine = new UpdateCars();
    this.btnAction = new CreateActionButtons();
  }
  render() {
    this.container
      .getElement()
      .append(this.btnPath.render(), this.createMashine.render(), this.updateMachine.render(), this.btnAction.render());
    document.body.append(this.container.getElement());
  }
}
export default CreateGarage;
