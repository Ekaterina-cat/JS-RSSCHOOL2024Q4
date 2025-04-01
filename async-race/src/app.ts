import CreateGarage from './pages/garage';

class App {
  container: CreateGarage;
  constructor() {
    this.container = new CreateGarage();
  }
  start() {
    return this.container.render();
  }
}
export default App;
