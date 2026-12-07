const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const form = document.getElementById('guess-form');
const input = document.getElementById('guess-input');
const guessButton = document.getElementById('guess-button');
const messagePanel = document.getElementById('message-panel');
const message = document.getElementById('message');
const messageIcon = document.getElementById('message-icon');
const attemptsDisplay = document.getElementById('attempts');
const bestDisplay = document.getElementById('best');
const restartButton = document.getElementById('restart-button');
const confettiLayer = document.getElementById('confetti-layer');

let luckyNumber;
let attempts;
let gameOver;
let bestScore = null;

function startGame() {
  luckyNumber = Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
  attempts = 0;
  gameOver = false;
  attemptsDisplay.textContent = attempts;
  input.value = '';
  input.disabled = false;
  guessButton.disabled = false;
  guessButton.textContent = 'Guess →';
  setMessage('Make your first guess to get started!', '💡', '');
  input.focus();
}

function setMessage(text, icon, type) {
  message.textContent = text;
  messageIcon.textContent = icon;
  messagePanel.className = `message-panel ${type}`;
}

function submitGuess(event) {
  event.preventDefault();
  if (gameOver) return;

  const guess = Number(input.value);
  if (!Number.isInteger(guess) || guess < MIN_NUMBER || guess > MAX_NUMBER) {
    setMessage('Enter a whole number from 1 to 50.', '⚠️', 'warning');
    input.focus();
    return;
  }

  attempts += 1;
  attemptsDisplay.textContent = attempts;

  if (guess === luckyNumber) {
    gameOver = true;
    if (bestScore === null || attempts < bestScore) bestScore = attempts;
    bestDisplay.textContent = bestScore;
    setMessage(`You got it! ${luckyNumber} was the lucky number. You won in ${attempts} ${attempts === 1 ? 'guess' : 'guesses'}!`, '🏆', 'success');
    input.disabled = true;
    guessButton.disabled = true;
    launchConfetti();
  } else if (guess < luckyNumber) {
    setMessage('Too low! Try a bigger number.', '⬆️', '');
  } else {
    setMessage('Too high! Try a smaller number.', '⬇️', '');
  }

  input.value = '';
  if (!gameOver) input.focus();
}

function launchConfetti() {
  const symbols = ['✦', '●', '◆', '✧'];
  for (let i = 0; i < 42; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.textContent = symbols[i % symbols.length];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    piece.style.color = ['#9b8cff', '#70e3c1', '#ffd68a', '#ff91b7'][i % 4];
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 3000);
  }
}

form.addEventListener('submit', submitGuess);
restartButton.addEventListener('click', startGame);
startGame();
