import { Response } from "../components/type";
import { APP_EVENTS } from "../const/appEvents";
import eventEmmiter from "../core/event";

class Api {
  socket = new WebSocket('ws://localhost:4000');
  onLogin(response: Response<{ user: { login: string } }>) {
    console.log('Полученные данные с сервера:', response);
    if (response.payload.user.login) {
      eventEmmiter.emit(APP_EVENTS.USER_LOGIN, response.payload.user.login);
    } else {
      throw Error ('Invalid response from server');
    }
  }
  onInactive(response: Response<{ users: { login: string }[] }>) {
    console.log('Получить данные о неактивных:', response);
    if (response.payload.users) {
        eventEmmiter.emit(APP_EVENTS.USER_INACTIVE, response.payload.users);
    } else {
      throw Error ('Invalid response from server');
    }
  }
  constructor() {
    this.connect();
    this.socket.onmessage = (event) => {
      const response = JSON.parse(event.data);
      switch (response.type) {
        case 'USER_LOGIN': 
            this.onLogin(response);
            break;
        case 'USER_INACTIVE': 
          this.onInactive(response);
          break;
      }
    };
  }
  async sendLoginRequest(codeID: string, login: string, password: string) {
    const request = {
      id: codeID,
      type: 'USER_LOGIN',
      payload: {
        user: {
          login: login,
          password: password,
        },
      },
    };
    this.socket.send(JSON.stringify(request));
  }
  async getAllAuthenticatedUsers(codeID: string) {
    const request = {
      id: codeID,
      type: "USER_INACTIVE",
      payload: null,
    };

    this.socket.send(JSON.stringify(request));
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

}
  export const API_SOCKET = new Api();
