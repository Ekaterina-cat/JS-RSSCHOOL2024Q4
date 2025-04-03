import CreateHTMLElement from '../../core/htmlelement';
import './button.css';

class CreateActionButtons {
  btnRace = new CreateHTMLElement('button', { class: 'btn btn-action' }, 'RACE');
  btnReset = new CreateHTMLElement('button', { class: 'btn btn-action' }, 'RESET');
  btnGenerate = new CreateHTMLElement('button', { class: 'btn btn-action' }, 'GENERATE CARS');
  container = new CreateHTMLElement('div', { class: 'btns-actions' });

  constructor() {}

  render(): HTMLElement {
    this.container
      .getElement()
      .append(this.btnRace.getElement(), this.btnReset.getElement(), this.btnGenerate.getElement());
    return this.container.getElement();
  }
}
export default CreateActionButtons;
