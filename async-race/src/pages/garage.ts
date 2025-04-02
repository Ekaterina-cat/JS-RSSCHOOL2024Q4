import CreateActionButtons from '../components/button/buttonAction';
import CreateButtonsNav from '../components/button/buttonNav';
import CreatePathSwitchButtons from '../components/button/buttonPath';
import CreateContainerGarage from '../components/containerCar/containerGarage';
import { CreateCars, UpdateCars } from '../components/input/actionsOnCars';
import CreateHTMLElement from '../core/htmlelement';
import './pages.css';

class CreateGarage {
  container: CreateHTMLElement;
  btnPath: CreatePathSwitchButtons;
  createMashine: CreateCars;
  updateMachine: UpdateCars;
  btnAction: CreateActionButtons;
  containerGarage: CreateContainerGarage;
  btnNav: CreateButtonsNav;

  constructor() {
    this.container = new CreateHTMLElement('section', { class: 'section' });
    this.btnPath = new CreatePathSwitchButtons();
    this.createMashine = new CreateCars();
    this.updateMachine = new UpdateCars();
    this.containerGarage = new CreateContainerGarage(1, 2);
    this.btnAction = new CreateActionButtons();

    this.btnNav = new CreateButtonsNav();
  }
  render(): HTMLElement {
    this.container
      .getElement()
      .append(
        this.btnPath.render(),
        this.createMashine.render(),
        this.updateMachine.render(),
        this.btnAction.render(),
        this.containerGarage.render(),
        this.btnNav.render()
      );
    return this.container.getElement();
  }
}
export default CreateGarage;
