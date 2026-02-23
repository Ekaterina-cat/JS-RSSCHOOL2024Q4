import CreateHTMLElement from '../../core/createHTMLElements';
import CreateModalWindow from '../createModalWindow';

class CreateButtonInfo {
  buttonlogic: CreateHTMLElement;
  modalWin = new CreateModalWindow();

  constructor(classBtn: string) {
    this.buttonlogic = new CreateHTMLElement('button', { class: `btn ${classBtn}` }, 'INFORMATION');
    this.buttonlogic.getElement().addEventListener('click', () => {
      this.modalWin.render().style.display = 'block';
    });
  }

  render(): HTMLElement {
    return this.buttonlogic.getElement();
  }
}

export default CreateButtonInfo;
