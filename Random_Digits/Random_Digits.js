var store = [];
var store2 = [];
var start = 1;
var end = 10;

function setup() {
  for (var i = start, index = 0; i <= end; i++, index++) {
    store[index] = i;
  }

  for (var i = start, index = 0; i <= end; i++, index++) {
    var a = floor(random(store.length));
    store2[index] = store[a];
    store.splice(a, 1);
    if (store.length == 0) {
      break;
    }
  }
}

function draw() {
  for (var i = start, index = 0; i <= end; i++, index++) {
    console.log(store2[index]);
  }
  noLoop();
}