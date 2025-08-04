function setup() {
  createCanvas(640, 480);
}

function draw() {
  background(51);
  stroke(255);
  translate(width / 2, height / 2);
  line(-100, 0, 0, 0);
  angleMode(DEGREES);
  var a = map(mouseX, 0, width, -125, -90);
  rotate(a);
  line(0, 0, 100, 0);
}