import RequestServer from "../websocket/requests";
import SecureUUIDGenerator from "../websocket/generalID";

class FormInputHandler {
  private containerForEnterName: HTMLElement;
  private containerForEnterPassword: HTMLElement;
  btnLogin: HTMLElement;
  server: RequestServer;
  codeId = new SecureUUIDGenerator();

  constructor(containerForEnterName: HTMLElement, containerForEnterPassword: HTMLElement, btnLogin: HTMLElement) {
    this.containerForEnterName = containerForEnterName;
    this.containerForEnterPassword = containerForEnterPassword;
    this.btnLogin = btnLogin;
    this.server = new RequestServer();
    this.initializeInputHandler();
  }

  private initializeInputHandler(): void {
    const inputName = this.containerForEnterName.children[1] as HTMLInputElement;
    const inputPassword = this.containerForEnterPassword.children[1] as HTMLInputElement;
    inputName.addEventListener('input', () => {
      if (inputName.value.length > 4) {
        inputPassword.disabled = false;
        inputPassword.classList.remove('disabled-input');
        inputPassword.addEventListener('input', () => {
          if (inputPassword.value.length > 4) {
            this.btnLogin.classList.remove('disabled');
            (this.btnLogin as HTMLButtonElement).disabled = false;
            this.btnLogin.addEventListener('click', async () => {
              await this.server.sendLoginRequest(this.codeId.generate(), inputName.value, inputPassword.value);
              await this.server.getAllAuthenticatedUsers();
            });
          }
        });
      }
    });
  }
}


export default FormInputHandler;
