class Tile {
  constructor(x, y, wh, index, next, c) {
    this.x = x;
    this.y = y;
    this.wh = wh;
    this.index = index;
    this.next = next;
    if (index % 2 == 0) {
      this.color = c;
    } else {
      this.color = color(red(c), green(c), blue(c), 127);
    }
  }

  getCenter() {
    let cx = this.x + this.wh / 2;
    let cy = this.y + this.wh / 2;
    return [cx, cy];
  }

  show() {
    fill(this.color);
    stroke(0);
    strokeWeight(1);
    rect(this.x, this.y, this.wh, this.wh);

    fill(0);
    stroke(0);
    strokeWeight(0);
    textSize(14);
    text(this.index + 1, this.x + 2, this.y + 14);
  }
}
