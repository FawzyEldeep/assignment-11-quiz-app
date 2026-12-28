
class Question {
    constructor(questionData) {
        this.question = this.decodeHTML(questionData.question);

        this.correctAnswer = this.decodeHTML(questionData.correct_answer);

        this.incorrectAnswers = questionData.incorrect_answers.map((answer) => {
            return this.decodeHTML(answer);
        });

        this.type = questionData.type;

        this.answers = this.shuffleAnswers();
    }

    // Decode HTML Entities
    decodeHTML(text) {
        var textarea = document.createElement("textarea");

        textarea.innerHTML = text;

        return textarea.value;
    }

    // Shuffle Answers
    shuffleAnswers() {
        var answers = [
            this.correctAnswer,
            ...this.incorrectAnswers
        ];

        return answers.sort(function () {
            return Math.random() - 0.5;
        });
    }

    // Check Answer
    checkAnswer(selectedAnswer) {
        return selectedAnswer === this.correctAnswer;
    }
}
