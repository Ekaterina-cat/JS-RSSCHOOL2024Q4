import CreateFormLogin from "../pages/loginPage";

class App {
    container = new CreateFormLogin();
    start() {
        document.body.append(this.container.render())
    }
  }
  export default App;