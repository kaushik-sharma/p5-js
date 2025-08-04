var tree = [];
var fruits = [];

var count = 0;

function setup() {
  createCanvas(400, 400);

  var a = createVector(width / 2, height);
  var b = createVector(width / 2, height - 100);
  var root = new Branch(a, b);

  tree[0] = root;
}

function mousePressed() {
  for (var i = tree.length - 1; i >= 0; i--) {
    if (!tree[i].finished) {
      tree.push(tree[i].branchR());
      tree.push(tree[i].branchL());
    }
    tree[i].finished = true;
  }
  count++;

  if (count === 6) {
    for (var i = 0; i < tree.length; i++) {
      if (!tree[i].finished) {
        var fruit = tree[i].end.copy();
        fruits.push(fruit);
      }
    }
  }
}

function draw() {
  background(51);

  for (var i = 0; i < tree.length; i++) {
    tree[i].show();
    //tree[i].jitter();
  }

  for (var i = 0; i < fruits.length; i++) {
    fill(255, 0, 100, 100);
    noStroke();
    ellipse(fruits[i].x, fruits[i].y, 8, 8);
  }

  if (random(100) < 10) {
    var remove = floor(random(fruits.length));
    fruits.splice(remove, 1);
  }
}