import HTMLElementCreate from "./templates/htmlelement";

class CanvasElement {
    canvas: HTMLElementCreate;
    constructor() {
        this.canvas = new HTMLElementCreate('canvas', {class: 'canvas', with: '512', height: '512'});
    }
    render() {
        return this.canvas.getElement();
    }
}

export default CanvasElement;