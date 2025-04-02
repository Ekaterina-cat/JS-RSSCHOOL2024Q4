import CreateHTMLElement from '../core/htmlelement';
import './style/actionsinput.css';

class CarsForm {
  inputCreate;
  inputColorCreate;
  btnCreate;

  constructor(buttonText: string, buttonClass: string) {
    this.inputCreate = new CreateHTMLElement('input', { class: 'title-cars', type: 'text' });
    this.inputColorCreate = new CreateHTMLElement('input', { class: 'input-color', type: 'color' });
    this.btnCreate = new CreateHTMLElement('button', { class: buttonClass }, buttonText);
  }

  render() {
    const container = new CreateHTMLElement('div', { class: 'action-for-cars' });
    container
      .getElement()
      .append(this.inputCreate.getElement(), this.inputColorCreate.getElement(), this.btnCreate.getElement());
    return container.getElement();
  }
}

export class CreateCars extends CarsForm {
  constructor() {
    super('CREATE', 'btn-create');
  }
}

export class UpdateCars extends CarsForm {
  constructor() {
    super('UPDATE', 'btn-update');
  }
}
