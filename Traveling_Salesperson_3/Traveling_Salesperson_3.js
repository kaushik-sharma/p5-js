var totalCities = 10;
var cities = [];

var order = [];

var totalPermutations;
var count = 1;

var recordDistance;
var bestEver;

var statusP;

var finished;

function setup() {
    createCanvas(600, 600);

    for (var i = 0; i < totalCities; i++) {
        var v = createVector(random(width), random(height / 2));
        cities[i] = v;
        order[i] = i;
    }

    var d = calcDistance(cities, order);
    recordDistance = d;
    bestEver = order.slice();

    totalPermutations = factorial(totalCities);
    console.log(totalPermutations);

    statusP = createP('').style('font-size', '14pt');
}

function draw() {
    background(0);

    for (var speed = 0; speed < 1000 && !finished; speed++) {
        var d = calcDistance(cities, order);
        if (d < recordDistance) {
            recordDistance = d;
            bestEver = order.slice();
        }

        var percent = count / totalPermutations * 100;
        statusP.html(nf(percent, 0, 2) + "% Completed");

        nextOrder();
    }

    beginShape();
    for (var i = 0; i < order.length; i++) {
        var n = bestEver[i];
        stroke(100, 250, 150);
        noFill();
        ellipse(cities[n].x, cities[n].y, 16, 16);
        vertex(cities[n].x, cities[n].y);
    }
    endShape();

    push();
    translate(0, height / 2);
    beginShape();
    for (var i = 0; i < order.length; i++) {
        var n = order[i];
        stroke(255);
        noFill();
        ellipse(cities[n].x, cities[n].y, 16, 16);
        vertex(cities[n].x, cities[n].y);
    }
    endShape();
    pop();
}

// This is the lexical order algorithm

function nextOrder() {
    // STEP 1
    var largestI = -1;
    for (var i = 0; i < order.length - 1; i++) {
        if (order[i] < order[i + 1]) {
            largestI = i;
        }
    }
    if (largestI == -1) {
        console.log('Finished');
        finished = true;
        noLoop();
    }

    // STEP 2
    var largestJ = -1;
    for (var j = 0; j < order.length; j++) {
        if (order[largestI] < order[j]) {
            largestJ = j;
        }
    }

    // STEP 3
    var temp = order[largestI];
    order[largestI] = order[largestJ];
    order[largestJ] = temp;

    // STEP 4
    var endArray = order.splice(largestI + 1);
    endArray.reverse();
    order = order.concat(endArray);

    count++;
}

function calcDistance(points, order) {
    var sum = 0;
    for (var i = 0; i < order.length - 1; i++) {
        var cityAIndex = order[i];
        var cityA = points[cityAIndex];
        var cityBIndex = order[i + 1];
        var cityB = points[cityBIndex];
        var d = dist(cityA.x, cityA.y, cityB.x, cityB.y);
        sum += d;
    }
    return sum;
}

function factorial(n) {
    if (n == 0 || n == 1)
        return 1;
    else
        return n * factorial(n - 1);
}