import CreatePathSwitchButtons from '../components/button/buttonPath';
import CreateHTMLElement from '../core/htmlelement';
import './pages.css';

class CreateWinners {
  container: CreateHTMLElement;
  btnPath: CreatePathSwitchButtons;

  constructor() {
    this.container = new CreateHTMLElement('section', { class: 'section' });
    this.btnPath = new CreatePathSwitchButtons();
  }
  render(): HTMLElement {
    this.container.getElement().append(this.btnPath.render());
    return this.container.getElement();
  }
}
export default CreateWinners;
