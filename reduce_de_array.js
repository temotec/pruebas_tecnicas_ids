Array.prototype.myOwnReduce = function(callback, initialValue) {
    if (typeof callback !== 'function') {
        throw new TypeError('el callback debe ser una función');
    }

    let acumulator;
    let startIndex;

    if (arguments.length >= 2) {
        acumulator = initialValue;
        startIndex = 0;
    } else {
        if (this.length === 0) {
            throw new TypeError('reduce de array vacio sin valor inicial');
        }
        acumulator = this[0];
        startIndex = 1;
    }

    for (let i = startIndex; i < this.length; i++) {
        acumulator = callback(acumulator, this[i], i, this);
    }
    return acumulator;
}

const array = [1,2,3,4,5];
const callback = (current, acumulator) => {
    acumulator += current; 
    return acumulator;
};

console.log(array.myOwnReduce(callback)); // 15