
var listaCompras = [];

function adicionarItem() {
    var item = prompt("Digite o valor do item a ser adicionado:");
    if (item == null){
        return false;
    }
    else {
        item = parseFloat(item);
        listaCompras.push(item);
        return true;
    }
}

function calcularTotal() {
    var total = 0;
    for (var i = 0; i < listaCompras.length; i++) {
        total += listaCompras[i];
    }
    return total;
}

function aplicarDesconto(total) {
    var parcelas = parseInt(prompt("Digite em quantas parcelas deseja dividir a compra (1 para à vista com 15% de desconto):"));
    if (parcelas == 1) {
        total *= 0.85; // Aplica 15% de desconto
    }
    return total / parcelas;
}


do{
    var x = adicionarItem()
} while (x != false);

var totalComDesconto = aplicarDesconto(calcularTotal());
alert("O valor por mês da compra é: R$ " + totalComDesconto);







