/* 雪花特效 - 低占用，左右幅度小，保留随机性，禁止左右滚动 */
(function() {
    // 禁止横向滚动
    document.documentElement.style.overflowX = 'hidden';
    document.body.style.overflowX = 'hidden';

    function SnowFall(options) {
        options = options || {};
        this.maxFlake = options.maxFlake || 60;   
        this.flakeSize = options.flakeSize || 10; 
        this.fallSpeed = options.fallSpeed || 0.9;
        this.horizontalAmplitude = options.horizontalAmplitude || 0.2;
    }

    SnowFall.prototype.start = function() {
        this.createCanvas();
        this.createFlakes();
        this.loop();
    };

    SnowFall.prototype.createCanvas = function() {
        const canvas = document.createElement("canvas");
        canvas.id = "snowfall";
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.position = "fixed";
        canvas.style.top = "0";
        canvas.style.left = "0";
        canvas.style.zIndex = "9999";
        canvas.style.pointerEvents = "none";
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
                stepSize: Math.random() / 50,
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
            flake.x += Math.cos(flake.step) * flake.horizontalAmplitude;

            // 保证雪花不超出屏幕
            flake.x = Math.min(Math.max(flake.x, 0), width);

            // 出屏幕重置
            if (flake.y > height) {
                flake.y = 0;
                flake.x = Math.random() * width;
            }
        }
    };

    SnowFall.prototype.renderFlakes = function() {
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;

        ctx.clearRect(0, 0, width, height);

        for (let flake of this.flakes) {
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

    // 启动雪花
    const snow = new SnowFall({
        maxFlake: 35, 
        flakeSize: 10, 
        fallSpeed: 0.9, 
        horizontalAmplitude: 0.2
    });
    snow.start();
})();
