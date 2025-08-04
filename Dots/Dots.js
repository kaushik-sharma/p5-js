var rows;
var cols;
var scl = 50;

function setup() {
  createCanvas(500, 500);

  rows = height / scl;
  cols = width / scl;
}

function draw() {
  background(0);

  for (var i = 0; i < rows; i++) {
    for (var j = 0; j < cols; j++) {
      var x = (j + 1) * scl - (scl / 2);  
      var y = (i + 1) * scl - (scl / 2);
      noStroke();
      fill(255);
      ellipse(x, y, 4, 4);
    }
  }
}