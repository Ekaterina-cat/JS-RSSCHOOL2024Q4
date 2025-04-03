import CreateHTMLElement from '../../core/htmlelement';
import './actionsInput.css';

class CarsForm {
  inputCreate= new CreateHTMLElement('input', { class: 'title-cars', type: 'text' });
  inputColorCreate = new CreateHTMLElement('input', { class: 'input-color', type: 'color' });
  container = new CreateHTMLElement('div', { class: 'action-for-cars' });
  btnCreate;

  constructor(buttonText: string, buttonClass: string) {
    this.btnCreate = new CreateHTMLElement('button', { class: buttonClass }, buttonText);
  }
  
  render(): HTMLElement {
    this.container
      .getElement()
      .append(this.inputCreate.getElement(), this.inputColorCreate.getElement(), this.btnCreate.getElement());
    return this.container.getElement();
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
