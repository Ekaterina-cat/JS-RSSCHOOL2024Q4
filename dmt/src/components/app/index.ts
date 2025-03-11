import OptionsPage from "../page/options";

class App {
    private contentPage: OptionsPage;

    constructor() {
      this.contentPage = new OptionsPage();
    }
  
    start() {
      this.contentPage.render();
    }

}
export default App;