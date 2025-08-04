class Particle {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.prev = createVector(x, y);
    this.vel = createVector();
    this.acc = createVector();
  }

  update() {
    this.vel.add(this.acc);
    this.vel.limit(50);
    this.pos.add(this.vel);
    this.acc.mult(5);
  }

  show() {
    stroke(255, 255);
    strokeWeight(255 % this.vel);
    point(this.pos.x, this.pos.y, this.prev.x, this.prev.y);

    this.prev.x = this.pos.x;
    this.prev.y = this.pos.y;
  }

  attracted(target) {
    let force = p5.Vector.sub(target, this.pos);
    let d = force.mag();
    d = constrain(d, 5, 100);
    let G = 100;
    let strength = G / (d * d);
    force.setMag(strength);
    if (d < 20) {
      force.mult(-1);
    }
    this.acc.add(force);
  }
}