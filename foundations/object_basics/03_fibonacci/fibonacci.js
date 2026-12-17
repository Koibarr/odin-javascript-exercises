const fibonacci = function(number) {
    if (number < 0 || (Number.isNaN(number)) || (typeof number !== `number`)) {
        return "OOPS";
    }

    let current = 0;
    let sum1 = 1;
    let sum2 = 0;

    for(i = 2; i <= number+1; i++){
        current = sum1 + sum2;
        sum1 = sum2;
        sum2 = current;
    }
    return current;
};

// Do not edit below this line
module.exports = fibonacci;
