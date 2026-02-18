class Player {
    constructor(x, y) {
        this.position = { x: x, y: y };
        this.health = 100;
    }

    move(direction) {
        switch (direction) {
            case 'up':
                this.position.y -= 1;
                break;
            case 'down':
                this.position.y += 1;
                break;
            case 'left':
                this.position.x -= 1;
                break;
            case 'right':
                this.position.x += 1;
                break;
        }
    }

    shoot() {
        // Logic for shooting
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health < 0) {
            this.health = 0;
        }
    }
}

export default Player;