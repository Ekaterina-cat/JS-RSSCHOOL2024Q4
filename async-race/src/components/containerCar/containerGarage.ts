import CreateHTMLElement from '../../core/htmlelement';
import CreateContainerCar from './containerCars';

class CreateContainerGarage {
  titleContainer: CreateHTMLElement;
  namePage: CreateHTMLElement;
  containerCar: CreateContainerCar;

  constructor(numberCar: number, numberPage: number) {
    this.containerCar = new CreateContainerCar();
    this.titleContainer = new CreateHTMLElement('h2', { class: 'containerGarage-title' }, `Garage (${numberCar})`);
    this.namePage = new CreateHTMLElement('h3', { class: 'containerGarage-page' }, `Page (${numberPage})`);
  }
  render() {
    const container = new CreateHTMLElement('section', { class: 'containerGarage' });
    container
      .getElement()
      .append(this.titleContainer.getElement(), this.namePage.getElement(), this.containerCar.render());
    return container.getElement();
  }
}

export default CreateContainerGarage;
