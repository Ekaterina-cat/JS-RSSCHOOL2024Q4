import CreateButtonInfo from '../components/buttons/buttonInfo';
import CreateButtonForLogin from '../components/buttons/buttonLogin';
import CreateModalWindow from '../components/createModalWindow';
import FormInputHandler from '../components/inputs/checkValueValidation';
import CreateInputForName from '../components/inputs/inputForName';
import CreateInputForPassword from '../components/inputs/inputForPassword';
import CreateHTMLElement from '../core/createHTMLElements';
import './pages.css';

class CreateFormLogin {
  container = new CreateHTMLElement('section', { class: 'section' });
  containerForm = new CreateHTMLElement('div', { class: 'container_form' });
  elemForm = new CreateHTMLElement('form', { class: 'form_login' });
  elemFieldste = new CreateHTMLElement('fieldset', { class: 'fields-group' });
  elemLegend = new CreateHTMLElement('legend', { class: 'text_legend' }, 'Authorization');
  containerForEnterName = new CreateInputForName().render();
  containerForEnterPassword = new CreateInputForPassword().render();
  btnLogin = new CreateButtonForLogin().render();
  btnInfo = new CreateButtonInfo('btn-info_autoriz').render();
  modalWin = new CreateModalWindow().render();

  constructor() {
    this.btnInfo.addEventListener('click', () => {
        this.modalWin.style.display = 'block';
        document.body.style.overflow = 'hidden';
      });
  }
  formInputHandler: FormInputHandler | null = null;

  render() {
    this.elemFieldste
      .getElement()
      .append(this.elemLegend.getElement(), this.containerForEnterName, this.containerForEnterPassword);
    this.containerForm.getElement().append(this.elemFieldste.getElement(), this.btnLogin, this.btnInfo);
    this.container.getElement().append(this.containerForm.getElement(), this.modalWin);
    this.formInputHandler = new FormInputHandler(
      this.containerForEnterName,
      this.containerForEnterPassword,
      this.btnLogin
    );
    return this.container.getElement();
  }
}

export default CreateFormLogin;
