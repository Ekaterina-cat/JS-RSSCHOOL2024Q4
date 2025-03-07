import BasicPageContent from "../../common/layout";

class App {
    private basicPageContent: BasicPageContent;

    constructor() {
      this.basicPageContent = new BasicPageContent();
    }
  
    start() {
      this.basicPageContent.render();
    }

}
export default App;