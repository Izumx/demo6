const scoreboardLetters = document.querySelectorAll(".scoreboard-letter");
const wordURL = "https://words.dev-apis.com/word-of-the-day";

let secretWord = "";
let isReady = false;
let isGameOver = false;

let currentRow = 0;
let currentCol = 0;

const COLS = 5;
const ROWS = 6;

async function wordOfTheDay() {
  const response = await fetch(wordURL);
  const data = await response.json();
  secretWord = data.word.toUpperCase();
  isReady = true;
  console.log("Secret word:", secretWord);
}

wordOfTheDay();

function isLetter(letter) {
  return /^[a-zA-Z]$/.test(letter);
}

function getIndex(row, col) {
  return row * COLS + col;
}

document.addEventListener("keydown", function (e) {
  if (!isReady || isGameOver) return;

  if (e.key === "Backspace") {
    if (currentCol > 0) {
      currentCol--;
      const index = getIndex(currentRow, currentCol);
      scoreboardLetters[index].textContent = "";
    }
    return;
  }

  if (e.key === "Enter") {
    if (currentCol === COLS) {
      checkWord();
    }
    return;
  }

  if (!isLetter(e.key)) return;

  if (currentCol < COLS) {
    const index = getIndex(currentRow, currentCol);
    scoreboardLetters[index].textContent = e.key.toUpperCase();
    currentCol++;
  }
});

function checkWord() {
  let guess = "";

  for (let col = 0; col < COLS; col++) {
    const index = getIndex(currentRow, col);
    guess += scoreboardLetters[index].textContent;
  }

  colorLetters(guess);

  if (guess === secretWord) {
    setTimeout(() => alert("YOU WIN 🔥"), 200);
    isGameOver = true;
    return;
  }

  currentRow++;
  currentCol = 0;

  if (currentRow === ROWS) {
    setTimeout(() => alert("YOU LOSE 😢 Word was: " + secretWord), 200);
    isGameOver = true;
  }
}

function colorLetters(guess) {
  const secretArray = secretWord.split("");
  const guessArray = guess.split("");

  for (let i = 0; i < COLS; i++) {
    const index = getIndex(currentRow, i);

    if (guessArray[i] === secretArray[i]) {
      scoreboardLetters[index].classList.add("correct");
      secretArray[i] = null;
      guessArray[i] = null;
    }
  }

  for (let i = 0; i < COLS; i++) {
    if (!guessArray[i]) continue;

    const index = getIndex(currentRow, i);

    if (secretArray.includes(guessArray[i])) {
      scoreboardLetters[index].classList.add("close");
      secretArray[secretArray.indexOf(guessArray[i])] = null;
    } else {
      scoreboardLetters[index].classList.add("wrong");
    }
  }
}
