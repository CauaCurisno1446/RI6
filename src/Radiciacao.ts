import Calculo from "./Calculo";

class Radiciacao extends Calculo{
    public calcular(numero1: number, numero2: number): number {
        let resposta = 0

        while(resposta ** numero2 < numero1){
            resposta++
        }

        if(resposta ** numero2 === numero1){
            return resposta
        }

        return -1
    }
}

export default Radiciacao