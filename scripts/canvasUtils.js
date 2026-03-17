class CanvasDesign {
    constructor(canvas, state, width, height) {
        this.canvas = canvas;
        this.state = state;
        this.canvas.width = this.width = width;
        this.canvas.height = this.height = height;
        this.ctx = this.canvas.getContext("2d");
        this.drawStatic();
    }
    drawStatic () {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = "gray";
        this.ctx.arc(this.width / 2, this.height / 2, this.width / 2, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.closePath();
        this.ctx.beginPath();
        this.ctx.fillStyle = "black";
        this.ctx.arc(this.width / 2, this.height / 2, this.width / 2.5, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.fillStyle = "lime";
        this.ctx.fillRect(0 + this.width / 2 - ((this.width / 1.75) / 2), this.height * 0.5 + 25, this.width / 1.75, 60);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.fillStyle = "green";
        this.ctx.arc(this.width / 2, this.height / 2 - 32, this.width / 2.75, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.fillStyle = 'rgb(0, 100, 0)';
        this.ctx.arc(this.width / 2, this.height / 2 - 32, this.width / 3, 0, Math.PI * 2);
        this.ctx.fill();
    }
    drawSent () {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = "gray";
        this.ctx.arc(this.width / 2, this.height / 2, this.width / 2, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.closePath();
        this.ctx.beginPath();
        this.ctx.fillStyle = "black";
        this.ctx.arc(this.width / 2, this.height / 2, this.width / 2.5, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.fillStyle = "wheat";
        this.ctx.fillRect(0 + this.width / 2 - ((this.width / 1.75) / 2), this.height * 0.5 + 25, this.width / 1.75, 60);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.fillStyle = "red";
        this.ctx.arc(this.width / 2, this.height / 2 - 32, this.width / 2.75, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.fillStyle = 'tomato';
        this.ctx.arc(this.width / 2, this.height / 2 - 32, this.width / 3, 0, Math.PI * 2);
        this.ctx.fill();
        setTimeout(() => this.drawStatic(), 1000)
    }
}


export {CanvasDesign}