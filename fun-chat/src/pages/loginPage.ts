import CreateButtonInfo from "../components/buttons/buttonInfo";
import CreateButtonForLogin from "../components/buttons/buttonLogin";
import CreateInputForName from "../components/inputs/inputForName";
import CreateInputForPassword from "../components/inputs/inputForPassword";
import CreateHTMLElement from "../core/createHTMLElements";
import "./pages.css";

class CreateFormLogin {
    container = new CreateHTMLElement('section', { class: 'section' });
    containerForm = new CreateHTMLElement('div', { class: 'container_form' });
    elemForm = new CreateHTMLElement('form', { class: 'form_login' });
    elemFieldste = new CreateHTMLElement('fieldset', { class: 'fields-group' });
    elemLegend = new CreateHTMLElement('legend', { class: 'text_legend' }, 'Authorization');
    containerForEnterName = new CreateInputForName().render();
    containerForEnterPassword = new CreateInputForPassword().render();
    btnLogin = new CreateButtonForLogin().render();
    btnInfo = new CreateButtonInfo().render();

    constructor() {}

    render() {
        this.elemFieldste.getElement().append(this.elemLegend.getElement(), this.containerForEnterName, this.containerForEnterPassword)
        this.containerForm.getElement().append(this.elemFieldste.getElement(), this.btnLogin, this.btnInfo);
        this.container.getElement().append(this.containerForm.getElement());
       return this.container.getElement();
    }
}

export default CreateFormLogin;