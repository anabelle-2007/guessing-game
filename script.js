let secret = Math.floor(Math.random() * 100) + 1;
const guessInput = document.getElementById("guess");
const message = document.getElementById("message");

document.getElementById("submit").addEventListener("click", function () {
  if (guessInput.value === "") {
    message.textContent = "Please type a number first.";
    return;
  }
  const guess = Number(guessInput.value);
  if (guess < secret) {
    message.textContent = "Too low! Try again.";
  } else if (guess > secret) {
    message.textContent = "Too high! Try again.";
  } else {
    message.textContent = "Correct! You win!";
  }
});

document.getElementById("restart").addEventListener("click", function () {
  secret = Math.floor(Math.random() * 100) + 1;
  message.textContent = "";
  guessInput.value = "";
});