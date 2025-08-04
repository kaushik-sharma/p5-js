function Matrix(rows, cols) {
  this.rows = rows;
  this.cols = cols;
  this.matrix = [];
  this.matrixTemp = [];

  for (var i = 0; i < this.rows; i++) {
    this.matrix[i] = [];
    for (var j = 0; j < this.cols; j++) {
      this.matrix[i][j] = null;
    }
  }

  for (var i = 0; i < this.rows; i++) {
    this.matrixTemp[i] = [];
    for (var j = 0; j < this.cols; j++) {
      this.matrixTemp[i][j] = null;
    }
  }
}

Matrix.prototype.randomize = function() {
  for (var i = 0; i < this.rows; i++) {
    for (var j = 0; j < this.cols; j++) {
      this.matrix[i][j] = Math.floor(Math.random() * 10);
    }
  }
}

Matrix.prototype.add = function(n) {
  if (n instanceof Matrix) {
    for (var i = 0; i < this.rows; i++) {
      for (var j = 0; j < this.cols; j++) {
        this.matrixTemp[i][j] = this.matrix[i][j] + n.matrix[i][j];
      }
    }
    this.matrix = this.matrixTemp;
    this.matrixTemp = null;
  } else {
    for (var i = 0; i < this.rows; i++) {
      for (var j = 0; j < this.cols; j++) {
        this.matrixTemp[i][j] = this.matrix[i][j] * n;
      }
    }
    this.matrix = this.matrixTemp;
    this.matrixTemp = null;
  }
}

Matrix.prototype.multiply = function(n) {
  for (var i = 0; i < this.rows; i++) {
    for (var j = 0; j < this.cols; j++) {
      this.matrixTemp[i][j] = this.matrix[i][j] * n;
    }
  }
  this.matrix = this.matrixTemp;
}

Matrix.prototype.dotProduct = function(n) {
  if (n instanceof Matrix) {
    for (var i = 0; i < this.rows; i++) {
      for (var j = 0; j < this.cols; j++) {
        this.matrixTemp[i][j] =  this.matrix[i][0] * n.matrix[0][j] + 
          this.matrix[i][1] * n.matrix[1][j] + this.matrix[i][2] * n.matrix[2][j];
      }
    }
    this.matrix = this.matrixTemp;
  }
}