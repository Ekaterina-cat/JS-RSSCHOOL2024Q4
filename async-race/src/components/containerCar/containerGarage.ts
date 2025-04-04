import EventEmitter from '../../core/eventemitter';
import CreateHTMLElement from '../../core/htmlelement';
import { GaragePageEvent } from './eventGarage';
import CreateBaseCar from './createBaseCar';

class CreateContainerGarage {
  titleContainer: CreateHTMLElement;
  namePage: CreateHTMLElement;
  containerCar = new CreateBaseCar();
  container = new CreateHTMLElement('section', { class: 'containerGarage' });
  eventEmitter = new EventEmitter();
  eventManager: GaragePageEvent;

  constructor(numberCar?: number, numberPage?: number) {
    this.titleContainer = new CreateHTMLElement('h2', { class: 'containerGarage-title' }, `Garage (${numberCar})`);
    this.namePage = new CreateHTMLElement('h3', { class: 'containerGarage-page' }, `Page (${numberPage})`);
    this.eventManager = new GaragePageEvent(this);
  }

  async render(): Promise<HTMLElement> {
    this.container.getElement().append(this.titleContainer.getElement(), this.namePage.getElement());
    const carsContainer = await this.containerCar.getCarsGarage();
    this.container.getElement().append(carsContainer);
    return this.container.getElement();
  }
}

export default CreateContainerGarage;
