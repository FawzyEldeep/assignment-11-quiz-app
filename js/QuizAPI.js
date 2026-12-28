
class QuizAPI {
    constructor() {
        this.baseURL = "https://opentdb.com/api.php";
    }

    buildURL(settings) {
        var params = new URLSearchParams();

        params.append("amount", settings.amount);

        if (settings.category !== "any") {
            params.append("category", settings.category);
        }

        if (settings.difficulty !== "any") {
            params.append("difficulty", settings.difficulty);
        }

        return `${this.baseURL}?${params.toString()}`;
    }

    async getQuestions(settings) {
        var url = this.buildURL(settings);

        var response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch questions");
        }

        var data = await response.json();

        if (data.response_code !== 0) {
            throw new Error("No questions found. Try different settings.");
        }

        return data.results;
    }
}
