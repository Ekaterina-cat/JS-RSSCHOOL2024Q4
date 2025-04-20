import { UserResponse } from "../type";
import RequestServer from "./requests";

class UserRequestHandler {
  requestServer: RequestServer;

  constructor(requestServer: RequestServer) {
    this.requestServer = requestServer;
  }

  async getAllAuthenticatedUsers(): Promise<void> {
    await this.requestServer.getConnectionPromise();

    const request = {
      id: "unique_request_id",
      type: "USER_INACTIVE",
      payload: null,
    };

    this.requestServer.getSocket().send(JSON.stringify(request));
  }

  handleResponse(response: UserResponse): void {
    if (response.type === "USER_INACTIVE") {
      console.log("Получен список аутентифицированных пользователей:", response.payload.users);
    }
  }
}

  export default UserRequestHandler;