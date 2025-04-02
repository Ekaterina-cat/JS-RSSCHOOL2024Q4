import CreateHTMLElement from '../../core/htmlelement';
import './button.css';

class CreateButtonsNav {
  btnPrev: CreateHTMLElement;
  btnNext: CreateHTMLElement;

  constructor() {
    this.btnPrev = new CreateHTMLElement('button', { class: 'btn-nav' }, 'PREV');
    this.btnNext = new CreateHTMLElement('button', { class: 'btn-nav' }, 'NEXT');
  }
  render() {
    const container = new CreateHTMLElement('div', { class: 'btns-nav' });
    container.getElement().append(this.btnPrev.getElement(), this.btnNext.getElement());
    return container.getElement();
  }
}
export default CreateButtonsNav;
