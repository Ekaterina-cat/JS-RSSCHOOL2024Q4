import { CarsForm } from "../input/actionsOnCars";

export class UpdateCars extends CarsForm {
    constructor() {
      super('UPDATE', 'btn-update');
      this.btnCreate.getElement().addEventListener('click', () => {
        this.eventEmitter.emit('updateCar');
      });
    }
  }