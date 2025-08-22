function distancia(str1, str2) {
    let diferencias = 0;
    const maxLength = Math.max(str1.length, str2.length);

    for (let i = 0; i < maxLength; i++) {
        if (i >= str1.length || i >= str2.length) {
            diferencias++;
        }
        else if (str1[i] !== str2[i]) {
            diferencias++;
        }
    }

    return diferencias;
}

console.log(distancia("hola", "hola")) // 0
console.log(distancia("sol", "tol")) // 1
console.log(distancia("carro", "correr")) // 3
console.log(distancia("casa", "casas"))
console.log(distancia("gato", "perro"))
