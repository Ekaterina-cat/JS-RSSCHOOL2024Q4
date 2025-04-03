import CreatePathSwitchButtons from '../components/button/buttonPath';
import CreateHTMLElement from '../core/htmlelement';
import './pages.css';

class CreateWinners {
  container = new CreateHTMLElement('section', { class: 'section' });
  btnPath = new CreatePathSwitchButtons();

  constructor() {}
  
  render(): HTMLElement {
    this.container.getElement().append(this.btnPath.render());
    return this.container.getElement();
  }
}
export default CreateWinners;
