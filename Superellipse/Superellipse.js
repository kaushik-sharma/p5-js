var slider;

function setup() {
  createCanvas(400, 400);

  slider = createSlider(0, 10, 2, 0.01);
}

function draw() {
  background(51);

  translate(width / 2, height / 2);

  var a = 200;
  var b = 100;
  var n = slider.value();

  stroke(255);
  noFill();

  var step = TWO_PI / 100;

  beginShape();
  for (var angle = 0; angle < TWO_PI; angle += step) {
    var x = pow(abs(cos(angle)), 2 / n) * a * Math.sign(cos(angle));
    var y = pow(abs(sin(angle)), 2 / n) * b * Math.sign(sin(angle));
    vertex(x, y);
  }
  endShape(CLOSE);
}