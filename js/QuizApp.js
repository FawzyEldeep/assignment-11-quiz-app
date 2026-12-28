
class QuizApp {
    constructor() {
        this.api = new QuizAPI();
        

        // Player Name
        this.playerName = "";

        this.questions = [];
        this.currentQuestionIndex = 0;

        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;

        this.timer = null;

        this.selectedAnswer = null;
        this.isAnswered = false;
    }

    // Start Game
    async startGame(settings) {
        try {
            this.playerName = settings.playerName || "Player";

            this.showScreen("loading-screen");

            var questionsData = await this.api.getQuestions(settings);

            this.questions = questionsData.map(function (questionData) {
                return new Question(questionData);
            });

            this.currentQuestionIndex = 0;
            this.score = 0;
            this.correctAnswers = 0;
            this.wrongAnswers = 0;

            this.showQuestion();

        } catch (error) {
            alert(error.message);
            this.showScreen("setup-screen");
        }
    }

    // Show Screen
    showScreen(screenId) {
        var screens = document.querySelectorAll(".screen");

        screens.forEach(function (screen) {
            screen.classList.remove("active");
        });

        var currentScreen = document.getElementById(screenId);

        currentScreen.classList.add("active");
    }

    // Show Question
    showQuestion() {
        this.isAnswered = false;
        this.selectedAnswer = null;

        var question = this.questions[this.currentQuestionIndex];

        var questionText = document.getElementById("question-text");
        var answersContainer = document.getElementById("answers-container");

        var questionNumber = document.getElementById("question-number");
        var scoreElement = document.getElementById("score");
        var progressBar = document.getElementById("progress");
        var nextButton = document.getElementById("next-btn");

        // Display Player Name
        document.getElementById("player-display").textContent =
            `Player: ${this.playerName}`;

        questionText.textContent = question.question;

        questionNumber.textContent =
            `Question ${this.currentQuestionIndex + 1} / ${this.questions.length}`;

        scoreElement.textContent = this.score;

        progressBar.style.width =
            `${((this.currentQuestionIndex + 1) / this.questions.length) * 100}%`;

        nextButton.disabled = true;

        answersContainer.innerHTML = "";

        question.answers.forEach((answer, index) => {
            var answerButton = document.createElement("button");

            answerButton.className = "answer-btn";

            answerButton.textContent = `${index + 1}. ${answer}`;

            answerButton.dataset.answer = answer;

            answerButton.addEventListener("click", () => {
                this.checkAnswer(answer, answerButton);
            });

            answersContainer.appendChild(answerButton);
        });

        this.showScreen("quiz-screen");

        this.startTimer();
    }

    // Check Answer
    checkAnswer(selectedAnswer, selectedButton) {
        if (this.isAnswered) {
            return;
        }

        this.isAnswered = true;
        this.selectedAnswer = selectedAnswer;

        this.timer.stop();

        var question = this.questions[this.currentQuestionIndex];

        var isCorrect = question.checkAnswer(selectedAnswer);

        var answerButtons = document.querySelectorAll(".answer-btn");

        answerButtons.forEach((button) => {
            button.disabled = true;

            var buttonAnswer = button.dataset.answer;

            if (buttonAnswer === question.correctAnswer) {
                button.classList.add("correct");
            }
        });

        if (isCorrect) {
            this.score++;
            this.correctAnswers++;

            selectedButton.classList.add("correct");

          

        } else {
            this.wrongAnswers++;

            selectedButton.classList.add("wrong");

           
        }

        document.getElementById("score").textContent = this.score;

        document.getElementById("next-btn").disabled = false;
    }

    // Start Timer
    startTimer() {
        var timerElement = document.getElementById("timer");

        this.timer = new Timer(
            15,

            (timeLeft) => {
                timerElement.textContent = timeLeft;
            },

            () => {
                if (this.isAnswered) {
                    return;
                }

                this.isAnswered = true;
                this.wrongAnswers++;

                

                var question = this.questions[this.currentQuestionIndex];

                var answerButtons = document.querySelectorAll(".answer-btn");

                answerButtons.forEach((button) => {
                    button.disabled = true;

                    var buttonAnswer = button.dataset.answer;

                    if (buttonAnswer === question.correctAnswer) {
                        button.classList.add("correct");
                    }
                });

                document.getElementById("next-btn").disabled = false;
            }
        );

        this.timer.start();
    }

    // Next Question
    nextQuestion() {
        this.currentQuestionIndex++;

        if (this.currentQuestionIndex < this.questions.length) {
            this.showQuestion();
        } else {
            this.showResult();
        }
    }

    // Show Result
    showResult() {
        if (this.timer) {
            this.timer.stop();
        }

        this.showScreen("result-screen");

        // Display Player Name
        document.getElementById("result-player-name").textContent =
            `Well done, ${this.playerName}!`;

        document.getElementById("final-score").textContent =
            `${this.score} / ${this.questions.length}`;

        document.getElementById("correct-answers").textContent =
            this.correctAnswers;

        document.getElementById("wrong-answers").textContent =
            this.wrongAnswers;
    }

    // Restart Game
    restartGame() {
        if (this.timer) {
            this.timer.stop();
        }

        this.questions = [];
        this.currentQuestionIndex = 0;

        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;

        this.selectedAnswer = null;
        this.isAnswered = false;

        this.playerName = "";

        document.getElementById("quiz-form").reset();

        document.querySelectorAll(".form-group select").forEach((select) => {
            select.classList.remove("valid", "invalid");
            select.nextElementSibling.textContent = "";
        });

        this.showScreen("setup-screen");
    }
}
