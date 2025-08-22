function compressString(str) {
    if (!str || str.length === 0) return '';
    let compressed = '';
    let count = 1;

    for (let i = 0; i < str.length; i++) {
        if (i < str.length -1 && str[i] === str[i+1]) {
            count++;
        } else {
            compressed += str[i] + count;
            count = 1;
        }
    }
    return compressed;
}

// Prueba
console.log(compressString('aabcccccaaa')); // "a2b1c5a3"
console.log(compressString('wwaaccjjlll')); // "w2a2c2j2l3"