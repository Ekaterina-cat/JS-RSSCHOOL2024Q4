import CanvasElement from "./canvas";

class CanvasSector extends CanvasElement {
    private sectorCount: number;
    constructor() {
        super();
        this.sectorCount = 0;
    }

    private drawSector(radius: number, startAngle: number, endAngle: number, color: string) {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        this.context.beginPath();
        this.context.moveTo(centerX, centerY);
        this.context.arc(centerX, centerY, radius, startAngle, endAngle);
        this.context.fillStyle = color;
        this.context.fill();
        this.context.stroke();
    }

    public render() {
        if (this.sectorCount === 0) {
            return this.canvas;
        }
        const anglePerSector = (Math.PI * 2) / 15;

        for (let i = 0; i < this.sectorCount; i++) {
            const randomColor = this.getRandomColor();
            const startAngle = i * anglePerSector;
            const endAngle = startAngle + anglePerSector;
            this.drawSector(250, startAngle, endAngle, randomColor);
        }

        return this.canvas;
    }
}

export default CanvasSector;