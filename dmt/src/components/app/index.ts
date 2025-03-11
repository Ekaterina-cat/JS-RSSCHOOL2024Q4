import ChangeHash from "../changehash";

class App {
    private contentPage: ChangeHash;

    constructor() {
      this.contentPage = new ChangeHash();
    }
  
    start() {
      this.contentPage.render();
    }

}
export default App;