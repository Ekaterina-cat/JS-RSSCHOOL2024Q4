import CreateFormLogin from "../pages/loginPage";

class App {
    container = new CreateFormLogin();
    async start() {
        const renderedElement = await this.container.render();
        document.body.append(renderedElement);
    }
  }
  export default App;