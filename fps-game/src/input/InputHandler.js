class InputHandler {
    constructor() {
        this.keys = {};
        this.mouse = {
            x: 0,
            y: 0,
            buttons: {}
        };
        this.listenForInput();
    }

    listenForInput() {
        window.addEventListener('keydown', (event) => {
            this.keys[event.code] = true;
        });

        window.addEventListener('keyup', (event) => {
            this.keys[event.code] = false;
        });

        window.addEventListener('mousemove', (event) => {
            this.mouse.x = event.clientX;
            this.mouse.y = event.clientY;
        });

        window.addEventListener('mousedown', (event) => {
            this.mouse.buttons[event.button] = true;
        });

        window.addEventListener('mouseup', (event) => {
            this.mouse.buttons[event.button] = false;
        });
    }

    getInputState() {
        return {
            keys: this.keys,
            mouse: this.mouse
        };
    }
}

export default InputHandler;