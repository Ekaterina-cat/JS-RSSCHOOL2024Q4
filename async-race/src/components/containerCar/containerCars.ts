import CreateHTMLElement from '../../core/htmlelement';
import { dataForCarSvg } from '../varitable';
import './styleContainerCars.css';

class CreateContainerCar {
  btnSelect = new CreateHTMLElement('button', { class: 'btn-select' }, 'SELECT');
  btnRemove = new CreateHTMLElement('button', { class: 'btn-remove' }, 'REMOVE');
  titleCar: CreateHTMLElement;
  btnStart = new CreateHTMLElement('button', { class: 'btn-start' }, 'START');
  btnStop = new CreateHTMLElement('button', { class: 'btn-stop' }, 'STOP');
  container = new CreateHTMLElement('div', { class: 'containerCar' });
  carSvg: HTMLElement;

  constructor(nameCar: string, colorCar: string) {
    this.titleCar = new CreateHTMLElement('h4', { class: 'name-car' }, nameCar);
    const parser = new DOMParser();
    const svgElement = parser.parseFromString(dataForCarSvg, 'image/svg+xml').documentElement;
    this.carSvg = svgElement;
    this.carSvg.style.fill = colorCar;
  }
  render(): HTMLElement {
    this.container
      .getElement()
      .append(
        this.btnSelect.getElement(),
        this.btnRemove.getElement(),
        this.titleCar.getElement(),
        this.btnStart.getElement(),
        this.btnStop.getElement(),
        this.carSvg
      );
    return this.container.getElement();
  }
}

export default CreateContainerCar;
