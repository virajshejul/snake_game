const board = document.getElementById("board");
const scoreBox = document.getElementById("score");

let snake = [{ x: 10, y: 10 }];
let food = { x: 5, y: 5 };
let direction = { x: 0, y: 0 };
let score = 0;

function draw() {
  board.innerHTML = "";

  // Draw snake
  snake.forEach((part) => {
    const snakeElement = document.createElement("div");
    snakeElement.style.gridColumnStart = part.x;
    snakeElement.style.gridRowStart = part.y;
    snakeElement.classList.add("snake");
    board.appendChild(snakeElement);
  });

  // Draw food
  const foodElement = document.createElement("div");
  foodElement.style.gridColumnStart = food.x;
  foodElement.style.gridRowStart = food.y;
  foodElement.classList.add("food");
  board.appendChild(foodElement);
}

function move() {
  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  snake.unshift(head);

  // Eat food
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreBox.innerText = "Score: " + score;
    generateFood();
  } else {
    snake.pop();
  }

  checkCollision();

  draw();
}

function generateFood() {
  food.x = Math.floor(Math.random() * 20) + 1;
  food.y = Math.floor(Math.random() * 20) + 1;
}

function checkCollision() {
  const head = snake[0];

  // Wall collision
  if (head.x < 1 || head.x > 20 || head.y < 1 || head.y > 20) {
    gameOver();
  }

  // Self collision
  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      gameOver();
    }
  }
}

function gameOver() {
  alert("Game Over! Your score: " + score);
  snake = [{ x: 10, y: 10 }];
  direction = { x: 0, y: 0 };
  score = 0;
  scoreBox.innerText = "Score: 0";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction.y !== 1) direction = { x: 0, y: -1 };
  if (e.key === "ArrowDown" && direction.y !== -1) direction = { x: 0, y: 1 };
  if (e.key === "ArrowLeft" && direction.x !== 1) direction = { x: -1, y: 0 };
  if (e.key === "ArrowRight" && direction.x !== -1)
    direction = { x: 1, y: 0 };
});

setInterval(move, 120);
draw();
