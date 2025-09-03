function somarDoisNumeros (valor1, valor2) {
    // 1. Soma todos os valores
    const resultado = valor1 + valor2;

    // 2.Retornar o resultado
    return resultado;
} 

function calcularMediaDeDoisNumeros (valor1, valor2) {
    // 1. Soma todos os valores
    const resultadoSomaDeDoisValores = somarDoisNumeros(valor1,valor2);

    // 2. Divide pala quantidade de numeros passados
    const resultadoMediaDeDoisValores = resultadoSomaDeDoisValores / 2;

    // 3.Retornar o resultado
    return resultadoSomaDeDoisValores;
} 

//compartilhar a função
module.exports = {
    somarDoisNumeros
}


/*function realizarSomaDosCamposDaTela() {
    const valor1;
    const valor2;
    If (valor1==0) || (valor2==0) {
        console.log('Digite valores maior que 0')
    }
    const resultado = somarDoisNumeros(valor1,valor2)
    console.log(resultado)

}*/