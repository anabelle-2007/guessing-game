let secret = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
const guessInput = document.getElementById("guess");
const message = document.getElementById("message");

document.getElementById("submit").addEventListener("click", function () {
  if (guessInput.value === "") {
    message.textContent = "Please type a number first.";
    return;
  }
  attempts++;
  const guess = Number(guessInput.value);
  if (guess < secret) {
    message.textContent = "Too low! Attempts: " + attempts;
  } else if (guess > secret) {
    message.textContent = "Too high! Attempts: " + attempts;
  } else {
    message.textContent = "Correct! You won in " + attempts + " attempts!";
  }
});

document.getElementById("restart").addEventListener("click", function () {
  secret = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  message.textContent = "";
  guessInput.value = "";
});