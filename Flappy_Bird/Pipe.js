function Pipe() {
  this.top = random(height / 2);
  this.bottom = random(height / 2);
  this.x = width;
  this.w = 20;
  this.speed = 2;
  this.highlight = false;

  this.hits = function(bird) {
    if (bird.y + d / 2 < this.top || bird.y + d / 2 > height - this.bottom) {
      if (bird.x + d / 2 > this.x && bird.x + d / 2 < this.x + this.w) {
        this.highlight = true;
        return true;
      }
    }
    this.highlight = false;
    return false;
  }

  this.show = function() {
    fill(255);
    if (this.highlight) {
      fill(255, 0, 0);
    }
    noStroke();
    rect(this.x, 0, this.w, this.top);
    rect(this.x, height - this.bottom, this.w, this.bottom);
  }

  this.update = function() {
    this.x -= this.speed;
  }

  this.isOffScreen = function() {
    return this.x <= -this.w
  }
}