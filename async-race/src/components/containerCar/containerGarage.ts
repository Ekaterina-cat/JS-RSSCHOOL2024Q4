import CreateHTMLElement from '../../core/htmlelement';
import CreateContainerCar from './containerCars';

class CreateContainerGarage {
  titleContainer: CreateHTMLElement;
  namePage: CreateHTMLElement;
  containerCar = new CreateContainerCar();
  container = new CreateHTMLElement('section', { class: 'containerGarage' });

  constructor(numberCar: number, numberPage: number) {
    this.titleContainer = new CreateHTMLElement('h2', { class: 'containerGarage-title' }, `Garage (${numberCar})`);
    this.namePage = new CreateHTMLElement('h3', { class: 'containerGarage-page' }, `Page (${numberPage})`);
  }
  render() {
    this.container
      .getElement()
      .append(this.titleContainer.getElement(), this.namePage.getElement(), this.containerCar.render());
    return this.container.getElement();
  }
}

export default CreateContainerGarage;
