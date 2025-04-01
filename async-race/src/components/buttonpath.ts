import CreateHTMLElement from '../core/htmlelement';

class CreatePathSwitchButtons {
  btnGarage: CreateHTMLElement;
  btnWinners: CreateHTMLElement;

  constructor() {
    this.btnGarage = new CreateHTMLElement('button', { class: 'btn btn-path' }, 'TO GARAGE');
    this.btnWinners = new CreateHTMLElement('button', { class: 'btn btn-path' }, 'TO WINNERS');
  }
  render() {
    const container = new CreateHTMLElement('div', { class: 'btn-path' });
    container.getElement().append(this.btnGarage.getElement(), this.btnWinners.getElement());
    return container.getElement();
  }
}
export default CreatePathSwitchButtons;
