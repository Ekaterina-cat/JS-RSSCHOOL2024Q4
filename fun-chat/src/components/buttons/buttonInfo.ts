import CreateHTMLElement from '../../core/createHTMLElements';
import CreateModalWindow from '../createModalWindow';

class CreateButtonInfo {
  buttonlogic = new CreateHTMLElement('button', { class: 'btn btn_info' }, 'INFORMATION');
  modalWin = new CreateModalWindow();

  constructor() {
    this.buttonlogic.getElement().addEventListener('click', () => {
      this.modalWin.render().style.display = 'block';
    });
  }

  render(): HTMLElement {
    return this.buttonlogic.getElement();
  }
}

export default CreateButtonInfo;
