// Generate a random number between 1 and 100
const rando = Math.floor(Math.random() * 100) + 1;

// Get references to HTML elements
const guessBtn = document.getElementById('guessBtn');
const guessInput = document.getElementById('guessInput');
const result = document.getElementById('result');

// Add event listener for the Guess button
guessBtn.addEventListener('click', () => {
  const num = Number(guessInput.value);

  if (num < rando) {
    result.textContent = "Too low! Try again.";
  } else if (num > rando) {
    result.textContent = "Too high! Try again.";
  } else if (num === rando) {
    result.textContent = `Congratulations! You've guessed the number: ${rando}`;
    guessBtn.disabled = true;
    guessInput.disabled = true;
  } else {
    result.textContent = "Please enter a valid number.";
  }

  guessInput.value = '';
  guessInput.focus();
});