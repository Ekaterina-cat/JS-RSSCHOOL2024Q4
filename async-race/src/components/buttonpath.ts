import CreateHTMLElement from '../core/htmlelement';
import './button.css';

class CreatePathSwitchButtons {
  btnGarage: CreateHTMLElement;
  btnWinners: CreateHTMLElement;

  constructor() {
    this.btnGarage = new CreateHTMLElement('button', { class: 'btn btn-path' }, 'TO GARAGE');
    this.btnWinners = new CreateHTMLElement('button', { class: 'btn btn-path' }, 'TO WINNERS');
  }
  render() {
    const container = new CreateHTMLElement('div', { class: 'btns-paths' });
    container.getElement().append(this.btnGarage.getElement(), this.btnWinners.getElement());
    return container.getElement();
  }
}
export default CreatePathSwitchButtons;
