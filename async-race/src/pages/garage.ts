import { CreateCars } from '../components/button/btnCreateCar';
import { UpdateCars } from '../components/button/btnUpdateCars';
import CreateActionButtons from '../components/button/buttonAction';
import CreateButtonsNav from '../components/button/buttonNav';
import CreatePathSwitchButtons from '../components/button/buttonPath';
import CreateContainerGarage from '../components/containerCar/containerGarage';
import CreateHTMLElement from '../core/htmlelement';
import './pages.css';

class CreateGarage {
  container = new CreateHTMLElement('section', { class: 'section' });
  btnPath = new CreatePathSwitchButtons();
  createMashine = new CreateCars();
  updateMachine = new UpdateCars();
  btnAction = new CreateActionButtons();
  containerGarage = new CreateContainerGarage(1, 1);
  btnNav = new CreateButtonsNav();

  constructor() {}

  async render(): Promise<HTMLElement> {
    const mainContainerPage = this.container.getElement();
    while (mainContainerPage.firstChild) {
      mainContainerPage.removeChild(mainContainerPage.firstChild);
    }
    const elementsPage = await Promise.all([
      this.btnPath.render(),
      this.createMashine.render(),
      this.updateMachine.render(),
      this.btnAction.render(),
      this.containerGarage.render(),
      this.btnNav.render(),
    ]);
    elementsPage.forEach((elemHTML) => {
      mainContainerPage.append(elemHTML);
    });

    return mainContainerPage;
  }
}
export default CreateGarage;
