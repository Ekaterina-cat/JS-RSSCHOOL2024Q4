import CreateHTMLElement from '../../core/htmlelement';
import { dataForCarSvg } from '../varitable';
import './styleContainerCars.css'

class CreateContainerCar {
  btnSelect: CreateHTMLElement;
  btnRemove: CreateHTMLElement;
  titleCar: CreateHTMLElement;
  btnStart: CreateHTMLElement;
  btnStop: CreateHTMLElement;
  carSvg: HTMLElement;

  constructor() {
    this.btnSelect = new CreateHTMLElement('button', { class: 'btn-select' }, 'SELECT');
    this.btnRemove = new CreateHTMLElement('button', { class: 'btn-remove' }, 'REMOVE');
    this.titleCar = new CreateHTMLElement('h4', { class: 'name-car' }, 'Volvo');
    this.btnStart = new CreateHTMLElement('button', { class: 'btn-start' }, 'START');
    this.btnStop = new CreateHTMLElement('button', { class: 'btn-stop' }, 'STOP');
    const parser = new DOMParser();
    const svgElement = parser.parseFromString(dataForCarSvg, 'image/svg+xml').documentElement;
    this.carSvg = svgElement;
  }
  render() {
    const container = new CreateHTMLElement('div', { class: 'containerCar' });
    container
      .getElement()
      .append(
        this.btnSelect.getElement(),
        this.btnRemove.getElement(),
        this.titleCar.getElement(),
        this.btnStart.getElement(),
        this.btnStop.getElement(),
        this.carSvg
      );
    return container.getElement();
  }
}

export default CreateContainerCar;
