class CanvasElement {
    canvas: HTMLCanvasElement;
    context: CanvasRenderingContext2D;

    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.className = 'canvas';
        this.canvas.width = 512;
        this.canvas.height = 512;
        this.context = this.canvas.getContext('2d') as CanvasRenderingContext2D;
        if (!this.context) {
            throw new Error('Unable to get 2d context');
        }
    }

    private drawCircle(radius: number, color: string) {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        this.context.beginPath();
        this.context.arc(centerX, centerY, radius, 0, Math.PI * 2, true);
        this.context.fillStyle = color;
        this.context.fill();
        this.context.stroke();
    }
    
    protected getRandomColor(): string {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    public render() {
        const randomColor = this.getRandomColor();
        this.drawCircle(250, randomColor);
        this.drawCircle(25, 'grey');
        return this.canvas;
    }
}

export default CanvasElement;