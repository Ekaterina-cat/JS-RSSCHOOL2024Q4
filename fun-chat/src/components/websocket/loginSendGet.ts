import CreateHeaderChat from "../createHeaderChat";

class LoginRequestHandler {
    socket = new WebSocket('ws://localhost:4000');
    username = new CreateHeaderChat();

    constructor() {
    }

    public async sendLoginRequest(codeID: string, login: string, password: string): Promise<string> {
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
            this.socket.send(JSON.stringify(request));

            this.socket.onmessage = (event) => {
                const data = JSON.parse(event.data);
                console.log('Полученные данные с сервера:', data);
                if (data.payload && data.payload.user && data.payload.user.login) {
                    resolve(data.payload.user.login);
                } else {
                    reject('Invalid response from server');
                }
            };

            this.socket.onerror = (error) => {
                reject('WebSocket error: ' + error);
            };
        });
    }
}

  export default LoginRequestHandler;