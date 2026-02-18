// This file is the entry point of the game. It initializes the game loop, sets up the canvas, and manages the overall game state.

import Game from './game/Game.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const game = new Game(ctx);

function gameLoop() {
    game.update();
    game.render();
    requestAnimationFrame(gameLoop);
}

game.start();
gameLoop();