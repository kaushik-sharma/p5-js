var d = 32;

function Bird() {
  this.x = 64;
  this.y = height / 2;

  this.gravity = 0.6;
  this.lift = -15;
  this.velocity = 0;

  this.show = function() {
    fill(255);
    noStroke();
    ellipse(this.x, this.y, d, d);
  }

  this.update = function() {
    this.velocity += this.gravity;
    this.velocity *= 0.9;
    this.y += this.velocity;

    if (this.y >= height - d / 2) {
      this.y = height - d / 2;
      this.velocity = 0;
    }
    if (this.y <= d / 2) {
      this.y = d / 2;
      this.velocity = 0;
    }
  }

  this.up = function() {
    this.velocity += this.lift;
  }
}