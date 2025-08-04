class Ball {

  constructor() {
    this.pos = createVector(width / 2, height / 2);
    this.r = 30;
    this.dir = createVector(1, 1);
    this.vel = createVector(1, 1).mult(8);
  }

  display() {
    ellipse(this.pos.x, this.pos.y, this.r * 2);
  }

  update() {
    this.pos.x += this.vel.x * this.dir.x;
    this.pos.y += this.vel.y * this.dir.y;
  }

  checkEdges() {
    if (this.pos.x < this.r && this.dir.x < 0)
      this.dir.x *= -1;
    else if (this.pos.x > width - this.r && this.dir.x > 0)
      this.dir.x *= -1;
    else if (this.pos.y < this.r && this.dir.y < 0)
      this.dir.y *= -1;
  }

  meets(paddle) {
    if (this.pos.y < paddle.pos.y &&
      this.pos.y > paddle.pos.y - this.r &&
      this.pos.x > paddle.pos.x - this.r &&
      this.pos.x < paddle.pos.x + paddle.w + this.r) {
      return true;
    } else {
      return false;
    }
  }

  hits(brick) {
    let distance = dist(this.pos.x, this.pos.y, brick.pos.x, brick.pos.y);
    if (distance < this.r + brick.r) {
      return true;
    } else {
      return false;
    }
  }
}