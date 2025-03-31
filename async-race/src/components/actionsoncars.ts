import CreateHTMLElement from "../core/htmlelement";

class CarsForm {
    inputCreate;
    inputColorCreate;
    btnCreate;

    constructor(buttonText: string) {
        this.inputCreate = new CreateHTMLElement('input', {class: 'input', type: 'text'});
        this.inputColorCreate = new CreateHTMLElement('input', {class: 'input-color', type: 'color'});
        this.btnCreate = new CreateHTMLElement('button', {class: 'btn'}, buttonText);
    }

    render() {
        const container = new CreateHTMLElement('div', {class: 'input-container'});
        container.getElement().append(this.inputCreate.getElement(), this.inputColorCreate.getElement(), this.btnCreate.getElement());
        return container.getElement();
    }
}

export class CreateCars extends CarsForm {
    constructor() {
        super('CREATE');
    }
}

export class UpdateCars extends CarsForm {
    constructor() {
        super('UPDATE');
    }
}