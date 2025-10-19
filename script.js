const canvas = document.getElementById("meuCanvas");
const ctx = canvas.getContext("2d");

let size = 20;
let snake, dx, dy, food, score;
let gameState = "menu"; // menu, playing, credits, gameover
let game; // interval
let speed = 10;

// Initialize game variables
function initGame() {
    snake = [{ x: 200, y: 200 }];
    dx = size;
    dy = 0;
    score = 0;
    food = {
        x: Math.floor(Math.random() * (canvas.width / size)) * size,
        y: Math.floor(Math.random() * (canvas.height / size)) * size
    };
}

// Draw main menu
function drawMenu() {
    ctx.fillStyle = "lightblue";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "black";
    ctx.font = "40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("FeliSnake 1", canvas.width/2, 100);

    // Play button
    ctx.fillStyle = "green";
    ctx.fillRect(canvas.width/2 - 75, 150, 150, 50);
    ctx.fillStyle = "white";
    ctx.fillText("Play", canvas.width/2, 185);

    // Credits button
    ctx.fillStyle = "blue";
    ctx.fillRect(canvas.width/2 - 75, 220, 150, 50);
    ctx.fillStyle = "white";
    ctx.fillText("Credits", canvas.width/2, 255);
}

// Draw credits screen
function drawCredits() {
    ctx.fillStyle = "lightblue";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Credits", canvas.width/2, 100);
    ctx.font = "20px Arial";
    ctx.fillText("Dev by Felici4no", canvas.width/2, 150);
    ctx.fillText("2025", canvas.width/2, 180);

    ctx.fillStyle = "red";
    ctx.fillRect(canvas.width/2 - 50, 300, 100, 40);
    ctx.fillStyle = "white";
    ctx.fillText("Back", canvas.width/2, 328);
}

// Draw score
function drawScore() {
    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.textAlign = "left";
    ctx.fillText("Score: " + score, 10, 25);
}

// Game update function
function update() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Wall collision
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
        gameOver();
        return;
    }

    // Self collision
    for (let i = 0; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    // Check food
    if (head.x === food.x && head.y === food.y) {
        score++;
        speed += 0.5;
        clearInterval(game);
        game = setInterval(update, 1000 / speed);
        food.x = Math.floor(Math.random() * (canvas.width / size)) * size;
        food.y = Math.floor(Math.random() * (canvas.height / size)) * size;
    } else {
        snake.pop();
    }

    // Clear canvas
    ctx.fillStyle = "lightblue";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, size, size);

    // Draw snake
    ctx.fillStyle = "green";
    snake.forEach(part => ctx.fillRect(part.x, part.y, size, size));

    // Draw score
    drawScore();
}

function gameOver() {
    clearInterval(game);
    gameState = "menu";
    alert("Game Over! Score: " + score);
}

// Keyboard controls
document.addEventListener("keydown", function(e) {
    if (gameState !== "playing") return;

    if (e.key === "ArrowUp" && dy === 0) {
        dx = 0; dy = -size;
    } else if (e.key === "ArrowDown" && dy === 0) {
        dx = 0; dy = size;
    } else if (e.key === "ArrowLeft" && dx === 0) {
        dx = -size; dy = 0;
    } else if (e.key === "ArrowRight" && dx === 0) {
        dx = size; dy = 0;
    }
});

// Mouse click for menu buttons
canvas.addEventListener("click", function(e) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (gameState === "menu") {
        // Play button
        if (mouseX > canvas.width/2 - 75 && mouseX < canvas.width/2 + 75 &&
            mouseY > 150 && mouseY < 200) {
            gameState = "playing";
            initGame();
            game = setInterval(update, 1000 / speed);
        }
        // Credits button
        if (mouseX > canvas.width/2 - 75 && mouseX < canvas.width/2 + 75 &&
            mouseY > 220 && mouseY < 270) {
            gameState = "credits";
        }
    } else if (gameState === "credits") {
        // Back button
        if (mouseX > canvas.width/2 - 50 && mouseX < canvas.width/2 + 50 &&
            mouseY > 300 && mouseY < 340) {
            gameState = "menu";
        }
    }
});

// Loop to draw menu/credits screens
function draw() {
    if (gameState === "menu") drawMenu();
    else if (gameState === "credits") drawCredits();
    requestAnimationFrame(draw);
}

// Start menu loop
draw();
