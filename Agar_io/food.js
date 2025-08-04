class Food {
  constructor(pos, radius) {
    this.pos = pos;
    this.radius = radius;
  }

  showFood() {
    noStroke();
    fill(0, 255, 0);
    ellipse(this.pos.x, this.pos.y, this.radius * 2, this.radius * 2);
  }
}
