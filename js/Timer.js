
class Timer {
    constructor(duration, onTick, onComplete) {
        this.duration = duration;
        this.timeLeft = duration;

        this.onTick = onTick;
        this.onComplete = onComplete;

        this.interval = null;
    }

    start() {
        this.stop();

        this.timeLeft = this.duration;

        this.onTick(this.timeLeft);

        this.interval = setInterval(() => {
            this.timeLeft--;

            this.onTick(this.timeLeft);

            if (this.timeLeft <= 0) {
                this.stop();
                this.onComplete();
            }
        }, 1000);
    }

    stop() {
        clearInterval(this.interval);
        this.interval = null;
    }

    reset() {
        this.stop();
        this.timeLeft = this.duration;
        this.onTick(this.timeLeft);
    }
}
