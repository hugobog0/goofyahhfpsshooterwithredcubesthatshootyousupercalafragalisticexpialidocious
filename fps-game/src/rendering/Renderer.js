class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.context = canvas.getContext('2d');
    }

    clear() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    draw(gameObject) {
        // Assuming gameObject has properties x, y, width, height, and color
        this.context.fillStyle = gameObject.color;
        this.context.fillRect(gameObject.x, gameObject.y, gameObject.width, gameObject.height);
    }

    setViewport(x, y, width, height) {
        this.context.setTransform(1, 0, 0, 1, -x, -y);
        this.canvas.width = width;
        this.canvas.height = height;
    }
}

export default Renderer;