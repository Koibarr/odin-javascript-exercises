const add = function(a, b) {
	 return a + b;
};

const subtract = function(a, b) {
	return a - b;
};

const sum = function(arr) {
	return arr.reduce((totSum, num) => totSum + num, 0);
};

const multiply = function(arr) {
  return arr.reduce((totSum, num) => totSum * num, 1);
};

const power = function(a, b) {
	return a**b;
};

const factorial = function(num) {
	var fact = 1;
  for(i = num; i > 0; i--){
    fact *= i;
  }
  return fact;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
