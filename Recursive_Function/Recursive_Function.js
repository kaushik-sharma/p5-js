var s = 0.25;

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(0);
  stroke(255);
  noFill();
  drawCircle(300, 300, 300);
  s+=0.01;
  if (s >= 0.5) {
    noLoop();
  }
}

function drawCircle(x, y, d) {
  ellipse(x, y, d);
  if (d > 2) {
    var newD = d * s;
    drawCircle(x + newD, y, newD);
    drawCircle(x - newD, y, newD);
    //drawCircle(x, y + newD, newD);
    //drawCircle(x, y - newD, newD);
  }
}