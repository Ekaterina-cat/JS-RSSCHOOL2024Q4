import CreateHeaderChat from "./createHeaderChat";
import CreateInputForName from "./inputs/inputForName";

class ChatInitializerUsername {
    async initialize() {
      const inputForName = new CreateInputForName();
      const username = await inputForName.getValue();
      const headerChat = new CreateHeaderChat(username).render();
      return headerChat;
    }
  }
  export default ChatInitializerUsername;
