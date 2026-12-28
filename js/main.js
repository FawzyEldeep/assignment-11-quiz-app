
// Create QuizApp Object
var quizApp = new QuizApp();

// Form Elements
var quizForm = document.getElementById("quiz-form");

var playerNameInput = document.getElementById("player-name");
var categoryInput = document.getElementById("category");
var difficultyInput = document.getElementById("difficulty");
var countInput = document.getElementById("question-count");

// Form Inputs (Validation)
var formInputs = [
    categoryInput,
    difficultyInput,
    countInput
];

// Validate Field
function validateField(input) {
    var errorMessage = input.nextElementSibling;

    if (input.value === "") {
        input.classList.add("invalid");
        input.classList.remove("valid");

        errorMessage.textContent = "Please select an option";

        return false;
    }

    input.classList.remove("invalid");
    input.classList.add("valid");

    errorMessage.textContent = "";

    return true;
}

// Validate On Change
formInputs.forEach(function (input) {
    input.addEventListener("change", function () {
        validateField(input);
    });
});

// Start Game
quizForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var isFormValid = true;

    formInputs.forEach(function (input) {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });

    if (!isFormValid) {
        return;
    }

    var settings = {
        playerName: playerNameInput.value.trim(),
        amount: countInput.value,
        category: categoryInput.value,
        difficulty: difficultyInput.value
    };

    quizApp.startGame(settings);
});

// Next Question
var nextButton = document.getElementById("next-btn");

nextButton.addEventListener("click", function () {
    quizApp.nextQuestion();
});

// Restart Game
var restartButton = document.getElementById("restart-btn");

restartButton.addEventListener("click", function () {
    quizApp.restartGame();
});
