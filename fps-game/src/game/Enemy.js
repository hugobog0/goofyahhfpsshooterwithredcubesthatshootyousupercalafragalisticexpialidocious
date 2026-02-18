class Enemy {
    constructor(position, health) {
        this.position = position;
        this.health = health;
    }

    move(newPosition) {
        this.position = newPosition;
    }

    attack() {
        // Logic for enemy attack
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            this.die();
        }
    }

    die() {
        // Logic for enemy death
    }
}

export default Enemy;