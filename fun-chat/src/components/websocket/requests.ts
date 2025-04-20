import LoginRequestHandler from "./loginSendGet";
import UserRequestHandler from "./UserRequestHandler";

class RequestServer {
  socket: WebSocket;
  connectionPromise: Promise<void>;
  loginRequestHandler: LoginRequestHandler;
  userRequestHandler: UserRequestHandler;

  constructor() {
    this.socket = new WebSocket('ws://localhost:4000');
    this.connectionPromise = this.connect();
    this.loginRequestHandler = new LoginRequestHandler(this);
    this.userRequestHandler = new UserRequestHandler(this);
    this.socket.onmessage = (event) => {
      const response = JSON.parse(event.data);
      this.userRequestHandler.handleResponse(response);
    };
  }

  async connect(): Promise<void> {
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

  async sendLoginRequest(codeID: string, login: string, password: string): Promise<void> {
    await this.connectionPromise;
    await this.loginRequestHandler.sendLoginRequest(codeID, login, password);
  }

 async getAllAuthenticatedUsers(): Promise<void> {
    await this.userRequestHandler.getAllAuthenticatedUsers();
  }

  getSocket(): WebSocket {
    return this.socket;
  }

  getConnectionPromise(): Promise<void> {
    return this.connectionPromise;
  }
}
  
  export default RequestServer;
