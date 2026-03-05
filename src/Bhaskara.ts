import Calculo from "./Calculo";

class Bhaskara extends Calculo{
    public calcular(numero1: number, numero2: number, numero3?: number): any {
        let delta = ((numero2)**2) - (4*numero1*numero3)

        let x1 = ((-numero2) + Math.sqrt(delta)) / (2*numero1)
        let x2 = ((-numero2) - Math.sqrt(delta)) / (2*numero1)

        return `Valor de x1: ${x1} e valor de x2: ${x2}`
    }
}

export default Bhaskara