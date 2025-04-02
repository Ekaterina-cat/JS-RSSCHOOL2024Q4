import CreateHTMLElement from '../core/htmlelement';
import './style/button.css';

class CreateActionButtons {
  btnRace: CreateHTMLElement;
  btnReset: CreateHTMLElement;
  btnGenerate: CreateHTMLElement;

  constructor() {
    this.btnRace = new CreateHTMLElement('button', { class: 'btn btn-action' }, 'RACE');
    this.btnReset = new CreateHTMLElement('button', { class: 'btn btn-action' }, 'RESET');
    this.btnGenerate = new CreateHTMLElement('button', { class: 'btn btn-action' }, 'GENERATE CARS');
  }
  render() {
    const container = new CreateHTMLElement('div', { class: 'btns-actions' });
    container.getElement().append(this.btnRace.getElement(), this.btnReset.getElement(), this.btnGenerate.getElement());
    return container.getElement();
  }
}
export default CreateActionButtons;
