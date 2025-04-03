import CreateHTMLElement from '../../core/htmlelement';
import './button.css';

class CreatePathSwitchButtons {
  btnGarage = new CreateHTMLElement('button', { class: 'btn-path' }, 'TO GARAGE');
  btnWinners = new CreateHTMLElement('button', { class: 'btn-path' }, 'TO WINNERS');
  container = new CreateHTMLElement('div', { class: 'btns-paths' });

  constructor() {
    this.btnGarage.getElement().addEventListener('click', () => {
      window.location.hash = '';
    });
    this.btnWinners.getElement().addEventListener('click', () => {
      window.location.hash = 'winners';
    });
  }

  render(): HTMLElement {
    this.container.getElement().append(this.btnGarage.getElement(), this.btnWinners.getElement());
    return this.container.getElement();
  }
}
export default CreatePathSwitchButtons;
