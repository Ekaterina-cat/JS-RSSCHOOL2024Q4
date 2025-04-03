import CreateContainerGarage from "./containerGarage";

export class GaragePageEvent{
    private garagePage: CreateContainerGarage;

    constructor(garagePage: CreateContainerGarage) {
        this.garagePage = garagePage;
        this.setupEventListeners();
    }

    private setupEventListeners(): void {
        this.garagePage.eventEmitter.on('createCar', () => {
            console.log('hello');
            this.garagePage.containerCar.render()
        });
        this.garagePage.eventEmitter.on('updateCar', () => {
            console.log('hello');
        });
    }
}