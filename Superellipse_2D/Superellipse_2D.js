var slider;

var n1 = 0.3;
var n2 = 0.3;
var n3 = 0.3;
var m;
var a = 1;
var b = 1;

var osc = 0;

function supershapes(angle) {  
  var part1 = (1 / a) * cos((m / 4) * angle);
  part1 = abs(part1);
  part1 = pow(part1, n2);

  var part2 = (1 / b) * sin((m / 4) * angle);
  part2 = abs(part2);
  part2 = pow(part2, n3);

  var part3 = part1 + part2;

  var radius = pow(part3, 1 / n1);
  radius = 1 / radius;

  return radius;
}

function setup() {
  createCanvas(400, 400);

  slider = createSlider(0, 10, 5, 1);
}

function draw() {
  background(51);

  //m = slider.value();
  m = map(sin(osc), -1, 1, 0, 10);
  osc += 0.02;

  translate(width / 2, height / 2);

  stroke(255);
  noFill();

  var mult = 100;

  var total = 500;
  var increment = TWO_PI / total;

  beginShape();
  for (var angle = 0; angle < TWO_PI; angle += increment) {
    var radius = supershapes(angle);
    var x = mult * radius * cos(angle);
    var y = mult * radius * sin(angle);
    vertex(x, y);
  }
  endShape(CLOSE);
}