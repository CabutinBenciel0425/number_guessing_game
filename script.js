'use strict';
const again = document.querySelector('.again');
const check = document.querySelector('.check');
const scoreEl = document.querySelector('.score');
const guess = document.querySelector('.guess');
const number = document.querySelector('.number');
const message = document.querySelector('.message');
const highScoreEl = document.querySelector('.highscore');
const body = document.querySelector('body');

const maxNum = 20;
let score = 20;
let highScore = 0;
let randomNum = 0;

getRandomNum();

function getRandomNum() {
  randomNum = Math.floor(Math.random() * maxNum + 1);
}

function gameOver() {
  message.textContent = '💥 Game over!';
  guess.disabled = true;
  check.disabled = true;
}

function updateScore() {
  score--;
  scoreEl.textContent = score;
  if (score <= 0) gameOver();
}

function compareNums() {
  const guessValue = Number(guess.value);
  if (!guess.value || guessValue < 1 || guessValue > maxNum) {
    message.textContent = '⛔ Enter a number between 1 and 20';
    updateScore();
    return;
  }
  if (guessValue > randomNum) {
    message.textContent = '📈 Too high!';
    updateScore();
  } else if (guessValue < randomNum) {
    message.textContent = '📉 Too low!';
    updateScore();
  } else if (guessValue === randomNum) {
    message.textContent = '🥳 Correct number!';
    number.classList.add('reveal');
    if (score > highScore) {
      highScore = score;
      highScoreEl.textContent = highScore;
    }
    number.textContent = randomNum;
    body.style.backgroundColor = '#60b347';
    guess.disabled = true;
  }
}

function reset() {
  score = 20;
  body.style.backgroundColor = '#222';
  number.textContent = '?';
  scoreEl.textContent = '20';
  message.textContent = 'Start guessing...';
  guess.value = '';
  guess.disabled = false;
  check.disabled = false;
  getRandomNum();
}

check.addEventListener('click', compareNums);

again.addEventListener('click', reset);

guess.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') compareNums();
});
