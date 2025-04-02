import CreateHTMLElement from '../core/htmlelement';
import './style/button.css';

class CreatePathSwitchButtons {
  btnGarage: CreateHTMLElement;
  btnWinners: CreateHTMLElement;

  constructor() {
    this.btnGarage = new CreateHTMLElement('button', { class: 'btn-path' }, 'TO GARAGE');
    this.btnWinners = new CreateHTMLElement('button', { class: 'btn-path' }, 'TO WINNERS');
    this.btnGarage.getElement().addEventListener('click', () => {
      window.location.hash = '';
    });
    this.btnWinners.getElement().addEventListener('click', () => {
      window.location.hash = 'winners'
    });
  }
  render() {
    const container = new CreateHTMLElement('div', { class: 'btns-paths' });
    container.getElement().append(this.btnGarage.getElement(), this.btnWinners.getElement());
    return container.getElement();
  }
}
export default CreatePathSwitchButtons;
