const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const scoreElement = document.getElementById('score');
const gameOverElement = document.getElementById('gameOver');
const finalScoreElement = document.getElementById('finalScore');

// Game settings
const box = 20;

let snake = [
  { x: 200, y: 200 },
  { x: 180, y: 200 },
  { x: 160, y: 200 },
];

let food = {
  x: 300,
  y: 200,
};

let direction = 'RIGHT';
let nextDirection = 'RIGHT';

let score = 0;
let gameInterval = null;
let gameActive = true;

// Draw snake
function drawSnake() {
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? '#39e75f' : '#20b84b';

    ctx.fillRect(part.x, part.y, box, box);

    ctx.strokeStyle = '#101820';
    ctx.strokeRect(part.x, part.y, box, box);
  });
}

// Draw food
function drawFood() {
  ctx.fillStyle = '#ff4545';

  ctx.fillRect(food.x, food.y, box, box);
}

// Draw game
function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawSnake();
  drawFood();
}

// Generate random food
function generateFood() {
  let newFood;

  do {
    newFood = {
      x: Math.floor(Math.random() * (canvas.width / box)) * box,
      y: Math.floor(Math.random() * (canvas.height / box)) * box,
    };
  } while (snake.some((part) => part.x === newFood.x && part.y === newFood.y));

  food = newFood;
}

// Move snake
function moveSnake() {
  if (!gameActive) return;

  direction = nextDirection;

  const head = { ...snake[0] };

  if (direction === 'UP') {
    head.y -= box;
  }

  if (direction === 'DOWN') {
    head.y += box;
  }

  if (direction === 'LEFT') {
    head.x -= box;
  }

  if (direction === 'RIGHT') {
    head.x += box;
  }

  // Check wall collision
  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= canvas.width ||
    head.y >= canvas.height
  ) {
    endGame();
    return;
  }

  // Check food
  const ateFood = head.x === food.x && head.y === food.y;

  // Check snake collision
  const bodyToCheck = ateFood ? snake : snake.slice(0, -1);

  if (bodyToCheck.some((part) => part.x === head.x && part.y === head.y)) {
    endGame();
    return;
  }

  // Add new head
  snake.unshift(head);

  if (ateFood) {
    score++;

    scoreElement.textContent = score;

    generateFood();
  } else {
    snake.pop();
  }

  drawGame();
}

// Keyboard controls

document.addEventListener("keydown", function(event) {

  if (!gameActive) return;

  // Prevent browser scrolling
  if (event.key.startsWith("Arrow")) {
      event.preventDefault();
  }

  if (event.key === "ArrowUp" && direction !== "DOWN") {
      nextDirection = "UP";
  }

  else if (event.key === "ArrowDown" && direction !== "UP") {
      nextDirection = "DOWN";
  }

  else if (event.key === "ArrowLeft" && direction !== "RIGHT") {
      nextDirection = "LEFT";
  }

  else if (event.key === "ArrowRight" && direction !== "LEFT") {
      nextDirection = "RIGHT";
  }

});


// Game over
function endGame() {
  gameActive = false;

  clearInterval(gameInterval);

  finalScoreElement.textContent = score;

  gameOverElement.style.display = 'block';
}

// Restart game
function restartGame() {
  snake = [
    { x: 200, y: 200 },
    { x: 180, y: 200 },
    { x: 160, y: 200 },
  ];

  direction = 'RIGHT';
  nextDirection = 'RIGHT';

  score = 0;

  scoreElement.textContent = score;

  gameActive = true;

  gameOverElement.style.display = 'none';

  generateFood();

  drawGame();

  gameInterval = setInterval(moveSnake, 120);
}

// Start game
generateFood();

drawGame();

gameInterval = setInterval(moveSnake, 120);
