import RequestServer from "./requests";

class LoginRequestHandler {
    requestServer: RequestServer;
  
    constructor(requestServer: RequestServer) {
      this.requestServer = requestServer;
    }
  
    async sendLoginRequest(codeID: string, login: string, password: string): Promise<string> {
      return new Promise((resolve, reject) => {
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
        this.requestServer.getSocket().send(JSON.stringify(request));
  
        this.requestServer.getSocket().onmessage = (event) => {
          const data = JSON.parse(event.data);
          console.log('Полученные данные с сервера:', data);
          if (data.payload && data.payload.user && data.payload.user.login) {
            resolve(data.payload.user.login);
          } else {
            reject('Invalid response from server');
          }
        };
  
        this.requestServer.getSocket().onerror = (error) => {
          reject('WebSocket error: ' + error);
        };
      });
    }
  }

  export default LoginRequestHandler;