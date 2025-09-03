//Testar a função
const { somarDoisNumeros } = require('../src/calculadora');
const { expect } = require('chai');

describe ('Testes da Função de Soma', function() {
    it ('A função deve ser capaz de somar dois números positivos', function () {
        //coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros (5,3);
        
        //compara o resultado com o valor que vc espera
        expect(resultadoDaSoma).to.equal(8);
    });
   
    it ('A função deve ser capaz de somar um número positivo e un negativo', function () {
        //coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros (-10,5);

        //compara o resultado com o valor que vc espera
        expect(resultadoDaSoma).to.equal(-5);
    });

    it ('A função deve ser capaz de somar dois números negativos', function () {
        //coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros (-8,-4);

        //compara o resultado com o valor que vc espera
        expect(resultadoDaSoma).to.equal(-12);
    });

    it ('A função deve ser capaz de somar dois números zerados', function () {
        //coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros (0,0);

        //compara o resultado com o valor que vc espera
        expect(resultadoDaSoma).to.equal(0);
    });
});


//Excluindo a parte manual
//const resultadoDaSoma = somarDoisNumeros (-10,5);
//console.log(resultadoDaSoma);