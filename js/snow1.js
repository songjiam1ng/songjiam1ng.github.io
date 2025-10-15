/* 优化雪花特效：低占用，左右幅度小，保留随机性 */
function SnowFall(options) {
    options = options || {};
    this.maxFlake = options.maxFlake || 60;   // 雪花数量
    this.flakeSize = options.flakeSize || 10; // 雪花最大尺寸
    this.fallSpeed = options.fallSpeed || 0.9;// 雪花下落速度
    this.horizontalAmplitude = options.horizontalAmplitude || 0.2; // 左右摆动幅度
}

SnowFall.prototype.start = function() {
    this.createCanvas();
    this.createFlakes();
    this.loop();
};

SnowFall.prototype.createCanvas = function() {
    var canvas = document.createElement("canvas");
    canvas.id = "snowfall";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.zIndex = "1";
    canvas.style.pointerEvents = "none";
    canvas.style.display = "block";
    document.body.appendChild(canvas);
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
};

SnowFall.prototype.createFlakes = function() {
    this.flakes = [];
    const width = this.canvas.width;
    const height = this.canvas.height;

    for (let i = 0; i < this.maxFlake; i++) {
        this.flakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * this.flakeSize + 2,
            speed: Math.random() * 0.6 + this.fallSpeed,
            step: Math.random() * Math.PI * 2,
            stepSize: Math.random() / 50, // 控制左右摆动速度
            horizontalAmplitude: Math.random() * this.horizontalAmplitude
        });
    }
};

SnowFall.prototype.updateFlakes = function() {
    const width = this.canvas.width;
    const height = this.canvas.height;

    for (let flake of this.flakes) {
        flake.step += flake.stepSize;
        flake.y += flake.speed;
        flake.x += Math.cos(flake.step) * flake.horizontalAmplitude; // 左右幅度小

        // 出屏幕重置
        if (flake.y > height) {
            flake.y = 0;
            flake.x = Math.random() * width;
        }
        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
    }
};

SnowFall.prototype.renderFlakes = function() {
    const ctx = this.ctx;
    const width = this.canvas.width;
    const height = this.canvas.height;

    ctx.clearRect(0, 0, width, height);

    for (let flake of this.flakes) {
        // 保留原来的颜色和透明度
        const gradient = ctx.createRadialGradient(flake.x, flake.y, 0, flake.x, flake.y, flake.size);
        gradient.addColorStop(0, "rgba(255,255,255,0.9)");
        gradient.addColorStop(0.5, "rgba(255,255,255,0.5)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        ctx.fill();
    }
};

SnowFall.prototype.loop = function() {
    this.updateFlakes();
    this.renderFlakes();
    requestAnimationFrame(() => this.loop());
};

// 使用示例
var snow = new SnowFall({
    maxFlake: 35, 
    flakeSize: 10, 
    fallSpeed: 0.9, 
    horizontalAmplitude: 0.2 // 调小摆动幅度
});
snow.start();
