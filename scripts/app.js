import {CanvasDesign} from "./canvasUtils.js";
import { Timer, NotificationM } from "./utils.js";


const canvasEl = document.getElementById("button");
const notificationM = new NotificationM(notification, "HELLO", 1000, false)

const amotekunNums = [

]

const statesAmotekunArr = [

]

const emergencystate = {
    "global": 112
}


class Security {
    constructor(time, date, location, state, panick, message, urgencylevel) {
        this.time = time;
        this.date = date;
        this.location = location;
        this.state = state;
        this.panick = panick;
        this.message = message;
        this.urgencylevel = urgencylevel;
        this.statesNum = statesAmotekunArr;
        this.emergency = [
            //this.emergencystate[0]
        ]
    }

    sendMessage() {
        const message = this.message || `I need urgent help! 
                                        I'm using the app on playstore`
    }

    receiveFeedback () {

    }
}

button.onclick = buttonFallback.onclick = () => {

}

function generateAmotekunArrayLG (a = []) {
    return [...a]
}

class Canvas {
    constructor(canvas, state) {
        this.canvas = canvas;
        this.state = state;
        this.canvasUI = new CanvasDesign(this.canvas, this.state, 300, 300);
    }

    send( ) {
        this.canvasUI.drawSent()
        const date = new Date();
        const timeP = `Time: ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
        const dateP = `Date: ${month(date.getDay())}, ${date.getDate()}, ${date.getFullYear()}`
        navigator.geolocation.getCurrentPosition((e) => {
            const apiUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${e.coords.latitude}&lon=${e.coords.longitude}&layer=address`;
            //const message = messageEl.show()
            const timer = new Timer(1000, () => {
                const security = new Security(timeP, dateP, e.coords, "Unknown", true, "This user is in need of urgent help!", "Level 10!");
                notificationM.message = "Sent!"
                notificationM.send()
            })
            timer.start()
            const panick = "YES!"
            fetch(apiUrl).then((data) => {
                data.json().then((result) => {
                    const stateP = state.textContent = result.address.state;
                    const security = new Security(timeP, dateP, e.coords, stateP, panick, message.value, "Level 8");
                    notificationM.message = "Sent!"
                    notificationM.send()
                })
            });
            //
        }, (err) => {
            console.warn(err);
            alert("Turn on your internet connection!");
        });
        
    }
}

const canvas = new Canvas(document.getElementById("button"), "on");
canvasEl.onclick = () => {
    canvas.send()
}

function month (e) {
    return ["Sunday", "Monday", "Tuesday", "Wednessday", "Thursday", "Friday", "Saturday"][e]
}
