const score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

const resultElement = document.querySelector('.js-result');
const movesElement = document.querySelector('.js-moves');
const scoreElement = document.querySelector('.js-score');
const autoPlayBtn = document.querySelector('.autoPlayBtn');
const resetButton = document.querySelector('.resetScorebtn');

let isAutoPlaying = false;
let intervalId;

setupEventListeners();
updateScore();

function setupEventListeners() {
  document.querySelectorAll('.movesBtn').forEach((button) => {
    const move = button.dataset.move;
    if (move) {
      button.addEventListener('click', () => playGame(move));
    }
  });

  resetButton.addEventListener('click', resetScore);
  autoPlayBtn.addEventListener('click', autoPlay);

  document.body.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'r') {
      playGame('rock');
    } else if (key === 'p') {
      playGame('paper');
    } else if (key === 's') {
      playGame('scissors');
    } else if (event.key === 'Enter') {
      autoPlay();
    } else if (event.key === 'Backspace') {
      resetScore();
    }
  });
}

function resetScore() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem('score');
  updateScore();
  resultElement.textContent = 'Score reset. Choose a move to play again.';
  resultElement.classList.remove('win', 'lose');
  movesElement.innerHTML = '';
}

function autoPlay() {
  if (!isAutoPlaying) {
    intervalId = setInterval(() => {
      const playerMove = pickcomputerMove();
      playGame(playerMove);
    }, 1000);
    isAutoPlaying = true;
    autoPlayBtn.textContent = 'Stop Playing';
  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;
    autoPlayBtn.textContent = 'Auto Play';
  }
}

function playGame(playerMove) {
  const computerMove = pickcomputerMove();
  let result = '';

  if (playerMove === computerMove) {
    result = 'Tie.';
  } else if (
    (playerMove === 'rock' && computerMove === 'scissors') ||
    (playerMove === 'paper' && computerMove === 'rock') ||
    (playerMove === 'scissors' && computerMove === 'paper')
  ) {
    result = 'You win.';
  } else {
    result = 'You lose.';
  }

  if (result === 'You win.') {
    score.wins += 1;
  } else if (result === 'You lose.') {
    score.losses += 1;
  } else {
    score.ties += 1;
  }

  localStorage.setItem('score', JSON.stringify(score));
  updateScore();

  resultElement.textContent = result;
  resultElement.classList.toggle('win', result === 'You win.');
  resultElement.classList.toggle('lose', result === 'You lose.');

  movesElement.innerHTML = `You <img src="assets/${playerMove}-emoji.png" alt="${playerMove}"> <span>VS</span> <img src="assets/${computerMove}-emoji.png" alt="${computerMove}"> Computer`;
}

function updateScore() {
  // This overwrites the template badges inside .js-score with the updated values
  scoreElement.innerHTML = `
    <span class="badge">Wins: ${score.wins}</span>
    <span class="badge">Losses: ${score.losses}</span>
    <span class="badge">Ties: ${score.ties}</span>
  `;
}

function pickcomputerMove() {
  const moves = ['rock', 'paper', 'scissors'];
  const randomIndex = Math.floor(Math.random() * moves.length);
  return moves[randomIndex];
}