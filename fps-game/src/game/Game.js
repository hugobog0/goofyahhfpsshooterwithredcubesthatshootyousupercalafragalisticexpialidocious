class Game {
    constructor() {
        this.isRunning = false;
        this.lastTime = 0;
        this.deltaTime = 0;
        this.gameObjects = [];
    }

    start() {
        this.isRunning = true;
        this.lastTime = performance.now();
        this.gameLoop();
    }

    gameLoop() {
        if (!this.isRunning) return;

        const currentTime = performance.now();
        this.deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        this.update();
        this.render();

        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        for (const obj of this.gameObjects) {
            if (obj.update) {
                obj.update(this.deltaTime);
            }
        }
    }

    render() {
        // Rendering logic will be handled by the Renderer class
    }

    addGameObject(gameObject) {
        this.gameObjects.push(gameObject);
    }

    stop() {
        this.isRunning = false;
    }
}

export default Game;