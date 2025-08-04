class Cell {
  constructor(i, j, w) {
    this.i = i;
    this.j = j;
    this.x = i * w;
    this.y = j * w;
    this.w = w;
    this.neighborCount = 0;
    this.bee = false;
    this.revealed = false;
  }

  show() {
    stroke(0);
    noFill();
    rect(this.x, this.y, this.w, this.w);
    if (this.revealed) {
      if (this.bee) {
        fill(127);
        ellipse(this.x + this.w * 0.5, this.y + this.w * 0.5, this.w * 0.5);
      }
      else {
        fill(200);
        rect(this.x, this.y, this.w, this.w);
        if (this.neighborCount > 0) {
          textAlign(CENTER);
          fill(0);
          text(this.neighborCount, this.x + this.w * 0.5, this.y + this.w * 0.75);
        }
      }
    }
  }

  countBees() {
    if (this.bee) {
      this.neighborCount = -1;
      return;
    }
    let total = 0;
    for (let xOff = -1; xOff <= 1; xOff++) {
      for (let yOff = -1; yOff <= 1; yOff++) {
        let i = this.i + xOff;
        let j = this.j + yOff;
        if (i > -1 && i < cols && j > -1 && j < rows) {
          let neighbor = grid[i][j];
          if (neighbor.bee) {
            total++;
          }
        }
      }
    }
    this.neighborCount = total;
  }

  contains(x, y) {
    return (x > this.x && x < this.x + this.w && y > this.y && y < this.y + this.w);
  }

  reveal() {
    this.revealed = true;
    if (this.neighborCount == 0) {
      this.floodFill();
    }
  }

  floodFill() {
    for (let xOff = -1; xOff <= 1; xOff++) {
      for (let yOff = -1; yOff <= 1; yOff++) {
        let i = this.i + xOff;
        let j = this.j + yOff;
        if (i > -1 && i < cols && j > -1 && j < rows) {
          let neighbor = grid[i][j];
          if (!neighbor.bee && !neighbor.revealed) {
            neighbor.reveal();
          }
        }
      }
    }
  }
}