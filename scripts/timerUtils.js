class Timer {
    constructor(waitTime = 0, timeout = () => {}) {
        this.waitTime = waitTime;
        this.timeout = timeout || this.timeoutFn;
    }
    start () {
        setTimeout(this.timeoutFn, this.waitTime, this);
    }
    timeoutFn (timer) {
        console.log(timer);
        timer.timeout();
    }
}
export {Timer}