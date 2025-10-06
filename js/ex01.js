
var v1, v2, v3;

function multiplica(n1, n2, n3) {
    var resultado = n1 * n2 * n3;
    document.write("O resultado da multiplicação é: " + resultado);
}

function lerValores() {
    v1 = parseFloat(prompt("Digite o primeiro valor:"));
    v2 = parseFloat(prompt("Digite o segundo valor:"));
    v3 = parseFloat(prompt("Digite o terceiro valor:"));
}

lerValores();
multiplica(v1, v2, v3);














