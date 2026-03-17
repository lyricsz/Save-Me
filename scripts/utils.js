class Timer {
    constructor(waitTime = 0, timeout = () => {}, autostart = false) {
        this.waitTime = waitTime;
        this.timeout = timeout || this.timeoutFn;
        autostart? this.start() : null;
    }
    start () {
        setTimeout(this.timeoutFn, this.waitTime, this);
    }
    timeoutFn (timer) {
        console.log(timer);
        timer.timeout();
    }
}

class NotificationM {
    constructor(notificationEl = Node, message = "", timeoutNum = 0, autostart) {
        this.notificationEl = notificationEl;
        this.autostart = autostart;
        this.message = message;
        this.timeoutNum = Number(timeoutNum);
        this.autostart? this.send() : null;
    } 
    send() {
        this.notificationEl.textContent = this.message;
        this.notificationEl.style.opacity = 1;
        setTimeout(this.timeout, this.timeoutNum, this)
    }
    timeout (e) {
        e.notificationEl.style.opacity = 0;
    }
}

export {Timer, NotificationM}