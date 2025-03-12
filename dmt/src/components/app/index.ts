import Routes from "../../common/routes";

class App {
    route = new Routes();
    start() {
      document.body.append(this.route.container!)
    }
}
export default App;