

function aprovação(media){
    if(media >= 7){
        return "Aprovado";
    } else if (media >= 4 && media < 7){
        return "Recuperação";
    } else {
        return "Reprovado";
    }
}

function calcularMedia(n1, n2, n3){
    var media = (n1*0.7) + (n2*0.2) + (n3*0.1);
    return media;
}


function Notas(){
    var nota1 = parseFloat(prompt("Digite a nota da prova:"));
    var nota2 = parseFloat(prompt("Digite a nota do trabalho:"));
    var nota3 = parseFloat(prompt("Digite a nota da lista de exercícios:"));
    var media = calcularMedia(nota1, nota2, nota3);
    alert(aprovação(media) + " - Nota de aprovação: " + media )
}

Notas();















