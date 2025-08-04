let particles = [];

function setup() {
  createCanvas(800, 400);
  for (let i = 0; i < 30; i++) {
    particles.push(new Particle());
  }
}

function draw() {
  background(255);
  for (const particle of particles) {
    particle.move();
    particle.connect();
    particle.show();
  }
}
