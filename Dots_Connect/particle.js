class Particle {
  constructor() {
    this.posX = random(width);
    this.posY = random(height);
    this.radius = 10;
    this.speed = random(1) < 0.5 ? 0.5 : 1;
    this.dirX = random(1) < 0.5 ? 1 : -1;
    this.dirY = random(1) < 0.5 ? 1 : -1;
    this.c = color(random(255), random(255), random(255));
  }

  show() {
    noStroke();
    fill(this.c);
    ellipse(this.posX, this.posY, this.radius * 2, this.radius * 2);
  }

  move() {
    this.posX += this.speed * this.dirX;
    this.posY += this.speed * this.dirY;
    if (this.posX <= 0 || this.posX >= width) {
      this.dirX *= -1;
      this.speed = random(1) < 0.5 ? 0.5 : 1;
    }
    if (this.posY <= 0 || this.posY >= height) {
      this.dirY *= -1;
      this.speed = random(1) < 0.5 ? 0.5 : 1;
    }
  }

  connect() {
    for (const particle of particles) {
      if (this != particle) {
        let distance = dist(this.posX, this.posY, particle.posX, particle.posY);
        if (distance <= 50) {
          stroke(this.c, map(distance, 0, 50, 255, 0));
          strokeWeight(2);
          line(this.posX, this.posY, particle.posX, particle.posY);
        }
      }
    }
  }
}
