var n, d, k, sliderN, sliderD, a, r, x, y;

function setup() {
  createCanvas(400, 400);
  sliderN = createSlider(1, 10, 0, 1);
  sliderD = createSlider(1, 10, 0, 1);
}

function draw() {
  background(51);

  n = sliderN.value();
  d = sliderD.value();
  k = n / d;

  translate(width / 2, height / 2);
  beginShape();
  stroke(255);
  strokeWeight(1);
  noFill();
  for (a = 0; a < TWO_PI * d; a += 0.02) {
    r = 200 * cos(k * a);
    x = r * cos(a);
    y = r * sin(a);
    vertex(x, y);
  }
  endShape(CLOSE);
}