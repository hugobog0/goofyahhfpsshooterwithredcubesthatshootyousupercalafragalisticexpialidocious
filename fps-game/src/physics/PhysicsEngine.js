class PhysicsEngine {
    constructor() {
        this.objects = [];
    }

    update(deltaTime) {
        this.objects.forEach(object => {
            object.position.x += object.velocity.x * deltaTime;
            object.position.y += object.velocity.y * deltaTime;
            object.position.z += object.velocity.z * deltaTime;
        });
        this.checkCollisions();
    }

    checkCollisions() {
        for (let i = 0; i < this.objects.length; i++) {
            for (let j = i + 1; j < this.objects.length; j++) {
                const objA = this.objects[i];
                const objB = this.objects[j];
                if (this.isColliding(objA, objB)) {
                    this.resolveCollision(objA, objB);
                }
            }
        }
    }

    isColliding(objA, objB) {
        // Simple AABB collision detection
        return (objA.position.x < objB.position.x + objB.width &&
                objA.position.x + objA.width > objB.position.x &&
                objA.position.y < objB.position.y + objB.height &&
                objA.position.y + objA.height > objB.position.y);
    }

    resolveCollision(objA, objB) {
        // Basic collision resolution logic
        const overlapX = (objA.position.x + objA.width / 2) - (objB.position.x + objB.width / 2);
        const overlapY = (objA.position.y + objA.height / 2) - (objB.position.y + objB.height / 2);

        if (Math.abs(overlapX) < Math.abs(overlapY)) {
            if (overlapX > 0) {
                objA.position.x += overlapX;
            } else {
                objB.position.x -= overlapX;
            }
        } else {
            if (overlapY > 0) {
                objA.position.y += overlapY;
            } else {
                objB.position.y -= overlapY;
            }
        }
    }

    addObject(object) {
        this.objects.push(object);
    }
}

export default PhysicsEngine;