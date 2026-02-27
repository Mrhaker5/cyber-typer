window.addEventListener('load', init);

// Globals
let time = 3;
let score = 0;
let isPlaying;

// DOM Elements
const wordInput = document.querySelector('#word-input');
const currentWord = document.querySelector('#current-word');
const scoreDisplay = document.querySelector('#score');
const timeDisplay = document.querySelector('#time');
const message = document.querySelector('#message');
const seconds = document.querySelector('#time');
const highScoreDisplay = document.querySelector('#high-score');
const levelSelect = document.querySelector('#levels');

// Technical Words Array
const words = [
    'algorithm', 'binary', 'compile', 'debugging', 'encryption',
    'firewall', 'gigabyte', 'html', 'interface', 'javascript',
    'kernel', 'linux', 'motherboard', 'network', 'operating',
    'python', 'query', 'runtime', 'server', 'terminal',
    'variable', 'widget', 'xml', 'yottabyte', 'zip'
];

// Load High Score from Local Storage
let highScore = localStorage.getItem('cyberTyperHighScore') || 0;
highScoreDisplay.innerHTML = highScore;

// Initialize Game
function init() {
    // Load a random word
    showWord(words);
    // Match word on input
    wordInput.addEventListener('input', startMatch);
    // Call countdown every second
    setInterval(countdown, 1000);
    // Check status every 50ms
    setInterval(checkStatus, 50);
    // Reset Timer based on difficulty
    levelSelect.addEventListener('change', () => {
        time = levelSelect.value;
    });
}

// Start match
function startMatch() {
    if (matchWords()) {
        isPlaying = true;
        time = parseInt(levelSelect.value) + 1; // Reset time + buffer
        showWord(words);
        wordInput.value = '';
        score++;
    }

    // If score is -1, display 0
    if (score === -1) {
        scoreDisplay.innerHTML = 0;
    } else {
        scoreDisplay.innerHTML = score;
    }
}

// Match currentWord to wordInput
function matchWords() {
    if (wordInput.value === currentWord.innerHTML) {
        message.innerHTML = 'Correct!';
        message.style.color = '#0ef';
        return true;
    } else {
        message.innerHTML = '';
        return false;
    }
}

// Pick & Show random word
function showWord(words) {
    // Generate random array index
    const randIndex = Math.floor(Math.random() * words.length);
    // Output random word
    currentWord.innerHTML = words[randIndex];
}

// Countdown timer
function countdown() {
    // Make sure time is not run out
    if (time > 0) {
        time--;
    } else if (time === 0) {
        // Game is over
        isPlaying = false;
    }
    timeDisplay.innerHTML = time;
}

// Check game status
function checkStatus() {
    if (!isPlaying && time === 0) {
        message.innerHTML = 'GAME OVER!!!';
        message.style.color = '#ff2d2d';
        score = -1; // Reset score

        // Update High Score Logic
        let currentScore = parseInt(scoreDisplay.innerHTML);
        if(currentScore > highScore) {
            localStorage.setItem('cyberTyperHighScore', currentScore);
            highScore = currentScore;
            highScoreDisplay.innerHTML = highScore;
        }
    }
}