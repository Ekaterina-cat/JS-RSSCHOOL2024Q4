import CreateHTMLElement from '../../core/htmlelement';
import CreateContainerCar from './containerCars';

class CreateBaseCar {
  containerCar: CreateHTMLElement;

  constructor() {
    this.containerCar = new CreateHTMLElement('div', { class: 'cars-container' });
  }

  public async getCarsGarage(): Promise<HTMLElement> {
    try {
      const responseGarage = await fetch('http://127.0.0.1:3000/garage');
      const data = await responseGarage.json();
      if (!Array.isArray(data)) {
        return this.containerCar.getElement();
      }
      data.forEach((carData) => {
        const car = this.createCarElement(carData.name, carData.color, carData.id);
        this.containerCar.getElement().append(car);
      });
    } catch (error) {
      console.error('Error while receiving data:', error);
    }
    return this.containerCar.getElement();
  }

  createCarElement(name: string, color: string, idCar: number): HTMLElement {
    const car = new CreateContainerCar(name, color, idCar);
    return car.render();
  }
}

export default CreateBaseCar;
