import EventEmitter from '../../core/eventemitter';
import CreateContainerCar from '../containerCar/containerCars';
import CreateBaseCar from '../containerCar/createBaseCar';
import { CarsForm } from '../input/actionsOnCars';
import { CarInfo } from '../type';

export class CreateCars extends CarsForm {
  eventEmitter = new EventEmitter();
  createBaseCar = new CreateBaseCar();

  constructor() {
    super('CREATE', 'btn-create');
    this.eventEmitter.on('addNewCar', (car: CarInfo[]) => {
      this.addCarDisplay(car);
    });
  }

  async addCarDisplay(car: CarInfo[]): Promise<void> {
    try {
      const container = await this.createBaseCar.getCarsGarage();
      car.forEach((carData) => {
        const carElement = this.createCarElement(carData.name, carData.color, carData.id);
        container.append(carElement);
      });
    } catch (error) {
      console.error('Error adding car to DOM:', error);
    }
  }

  createCarElement(name: string, color: string, idCar: number): HTMLElement {
    const car = new CreateContainerCar(name, color, idCar);
    return car.render();
  }
}
