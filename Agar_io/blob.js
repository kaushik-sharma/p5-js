class Blob {
  constructor(pos, radius) {
    this.pos = pos;
    this.radius = radius;
    this.velocity = createVector(0, 0);
    this.yOff = 0;
  }

  update() {
    let newVelocity = createVector(mouseX - 0.5 * width, mouseY - 0.5 * height);
    newVelocity.limit(3);
    this.velocity.lerp(newVelocity, 0.1);
    this.pos.add(this.velocity);
  }

  show() {
    noStroke();
    fill(0, 200, 255);
    push();
    translate(this.pos.x, this.pos.y);
    beginShape();
    let xOff = 0;
    for (let a = 0; a < TWO_PI; a += 0.1) {
      let offset = map(noise(xOff + this.yOff), 0, 1, -10, 10);
      let radius = this.radius + offset;
      let x = radius * cos(a);
      let y = radius * sin(a);
      vertex(x, y);
      xOff += 0.1;
    }
    endShape();
    pop();
    this.yOff += 0.02;
  }

  eats(other) {
    let dist = p5.Vector.dist(this.pos, other.pos);
    if (dist < this.radius + other.radius) {
      let newArea = PI * pow(this.radius, 2) + PI * pow(other.radius, 2);
      this.radius = sqrt(newArea / PI);
      return true;
    } else {
      return false;
    }
  }
}
