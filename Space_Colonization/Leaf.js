class Leaf {
  constructor() {
    this.pos = p5.Vector.random2D();
    // Ellipse radius
    this.pos.mult(random(150));
    // Ellipse x position
    this.pos.x += width / 2;
    // Ellipse y position
    this.pos.y += height / 2 - 50;
    this.pos = createVector(this.pos.x, this.pos.y);
    //this.pos = createVector(random(width), random(height - 100));
    this.reached = false;
  }
  show() {
    fill(255);
    noStroke();
    ellipse(this.pos.x, this.pos.y, 4, 4);
  }
}