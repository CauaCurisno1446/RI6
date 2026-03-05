import * as readline from 'readline';
import Soma from './Soma';
import Subtracao from './Subtracao';
import Multiplicacao from './Multiplicacao';
import Divisao from './Divisao';
import Potenciacao from './Potenciacao';
import Radiciacao from './Radiciacao'
import Bhaskara from './Bhaskara';

let leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


leitor.question("Quais são os números e a operação desejada?\n", (valor) => {
    let instrucoes = valor.split(' ')
    let numero1 = Number(instrucoes[0])
    let numero2 = Number(instrucoes[1])
    let operacao = instrucoes[instrucoes.length - 1]

    if(instrucoes.length == 1){
        operacao = instrucoes[0]
    }
    
    console.log(`Essas foram suas instruções: ${instrucoes}\n`)

    let calculo
    switch(operacao){
        case "Somar":
            calculo = new Soma()
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
            break
        case "Subtracao":
            calculo = new Subtracao()
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
            break
        case "Multiplicacao":
            calculo = new Multiplicacao()
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
            break
        case "Divisao":
            calculo = new Divisao()
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
            break
        case "Radiciacao":
            calculo = new Radiciacao()
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
            break
        case "Potenciacao":
            calculo = new Potenciacao()
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
            break
        case "Bhaskara":
            let numero3 = Number(instrucoes[2])
            calculo = new Bhaskara()
            console.log(`O valor da operação é: ${calculo.calcular(numero1, numero2, numero3)}`)
            break
    }
})