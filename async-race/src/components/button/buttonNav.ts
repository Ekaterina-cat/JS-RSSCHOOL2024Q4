import CreateHTMLElement from '../../core/htmlelement';
import './button.css';

class CreateButtonsNav {
  btnPrev = new CreateHTMLElement('button', { class: 'btn-nav' }, 'PREV');
  btnNext = new CreateHTMLElement('button', { class: 'btn-nav' }, 'NEXT');
  container = new CreateHTMLElement('div', { class: 'btns-nav' });

  constructor() {}

  render(): HTMLElement {
    this.container.getElement().append(this.btnPrev.getElement(), this.btnNext.getElement());
    return this.container.getElement();
  }
}
export default CreateButtonsNav;
