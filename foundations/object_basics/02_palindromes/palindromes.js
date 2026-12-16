const palindromes = function (string) {
    var s = string
        .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"")
        .replace(/\s+/g, '')
        .toLowerCase();
    const reversed = s.split("").reverse("").join("");
    return s === reversed;
};

// Do not edit below this line
module.exports = palindromes;