function calcularMedia(numeros) {
    let soma = 0;
    let totalNumeros =numeros.length;
    for (let i = 0; i < totalNumeros; i++) {
        soma += numeros[i];
        console.log(i);
            console.log(numeros);
    }
    return soma / totalNumeros;
}
console.log(calcularMedia([10, 20, 30]));

