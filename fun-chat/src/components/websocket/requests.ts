import LoginRequestHandler from "./loginSendGet";

class RequestServer {
  socket: WebSocket;
  connectionPromise: Promise<void>;
  loginRequestHandler: LoginRequestHandler;

  constructor() {
    this.socket = new WebSocket('ws://localhost:4000');
    this.connectionPromise = this.connect();
    this.loginRequestHandler = new LoginRequestHandler();
  }

  private async connect(): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      this.socket.onopen = () => {
        console.log('Соединение установлено');
        resolve();
      };

      this.socket.onerror = (error) => {
        console.error('Ошибка соединения:', error);
        reject(error);
      };
    });
  }

  public async sendLoginRequest(codeID: string, login: string, password: string): Promise<void> {
    await this.connectionPromise;
    await this.loginRequestHandler.sendLoginRequest(codeID, login, password);
  }
}
  
  export default RequestServer;
