import EventEmitter from '../../core/eventemitter';
import CreateHTMLElement from '../../core/htmlelement';
import CreateNewCar from '../containerCar/createNewCar';
import { CarInfo } from '../type';
import './actionsInput.css';

export class CarsForm {
  inputCreate = new CreateHTMLElement('input', { class: 'title-cars', type: 'text' });
  inputColorCreate = new CreateHTMLElement('input', { class: 'input-color', type: 'color' });
  container = new CreateHTMLElement('div', { class: 'action-for-cars' });
  btnCreate;
  eventEmitter = new EventEmitter();
  cars: CarInfo[] = [];;

  constructor(buttonText: string, buttonClass: string) {
    this.btnCreate = new CreateHTMLElement('button', { class: buttonClass }, buttonText);
    this.saveAndGetNewCar();
  }

  private saveAndGetNewCar(): void {
    this.btnCreate.getElement().addEventListener('click', async () => {
      const carName = (this.inputCreate.getElement() as HTMLInputElement).value.trim();
      const carColor = (this.inputColorCreate.getElement() as HTMLInputElement).value;
      try {
        const newCar = await CreateNewCar.createCar(carName, carColor);
        this.cars.push(newCar);

        (this.inputCreate.getElement() as HTMLInputElement).value = '';
        (this.inputColorCreate.getElement() as HTMLInputElement).value = '#2C2C2C';

        this.eventEmitter.emit('addNewCar', [newCar]);
      } catch (error) {
        console.error('Ошибка при создании машины:', error);
      }
    });
  }

  render(): HTMLElement {
    this.container
      .getElement()
      .append(this.inputCreate.getElement(), this.inputColorCreate.getElement(), this.btnCreate.getElement());
    return this.container.getElement();
  }
}
