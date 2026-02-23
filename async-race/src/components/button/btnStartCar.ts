import CreateHTMLElement from "../../core/htmlelement";
import { CarState } from "../type";

class StartCar {
    btn = new CreateHTMLElement('button', { class: 'btn-start' }, 'START');

    constructor () {
        this.btn.getElement().addEventListener('click', this.handleStartClick.bind(this));
    }

    getElement(): HTMLElement {
        return this.btn.getElement();
    }
    async handleStartClick() {
        console.log(await this.startStopEngine(1, 'started'));
    }
    async startStopEngine(carId: number, status: 'started' | 'stopped'): Promise<CarState> {
        if ((!Number.isInteger(carId) || carId <= 0) || (status !== 'started' && status !== 'stopped')) {
            throw new Error("ID must be a positive integer or the status is invalid");
        }
        const url = new URL('http://127.0.0.1:3000/engine');
        url.searchParams.set('id', carId.toString());
        url.searchParams.set('status', status);
    
        try {
            const response = await fetch(url, {
                method: 'PATCH',
            });
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Server error: ${errorText}`);
            }
            const data = await response.json();
            console.log(data.velocity, data.distance);
            
            return {
                velocity: data.velocity,
                distance: data.distance
            };

        } catch (error) {
            throw new Error(`Unexpected error: ${String(error)}`);
        }
    }
}

export default StartCar;