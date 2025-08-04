var particles = [];

function setup() {
    createCanvas(600, 400);
}

function draw() {
    background(0);

    for (var i = 0; i < 5; i++) {
        var p = new Particle();
        particles.push(p);
    }

    for (var i = particles.length - 1; i >= 0; i--) {
        particles[i].show();
        particles[i].update();
        if (particles[i].finished()) {
            particles.splice(i, 1);
        }
    }
}

class Particle {
    constructor() {
        this.x = 300;
        this.y = 380;
        this.vx = random(-1, 1);
        this.vy = random(-5, -1);
        this.alpha = 255;
    }

    finished() {
        return this.alpha < 0;
    }

    show() {
        noStroke();
        fill(255, this.alpha);
        ellipse(this.x, this.y, 16);
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 5;
    }
}
