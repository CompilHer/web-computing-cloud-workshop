"use strict";

const secretNumber = 42;
const guessedNumber = 50;

console.log(`Guessed Number: ${guessedNumber}`);

if (guessedNumber === secretNumber) {
    console.log("Correct! You guessed the secret number.");
} else if (guessedNumber > secretNumber) {
    console.log("Too high! Your guess is greater than the secret number.");
} else {
    console.log("Too low! Your guess is less than the secret number.");
}
