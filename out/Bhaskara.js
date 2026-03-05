"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Calculo_1 = __importDefault(require("./Calculo"));
class Bhaskara extends Calculo_1.default {
    calcular(numero1, numero2, numero3) {
        let delta = (Math.pow((numero2), 2)) - (4 * numero1 * numero3);
        let x1 = ((-numero2) + Math.sqrt(delta)) / (2 * numero1);
        let x2 = ((-numero2) - Math.sqrt(delta)) / (2 * numero1);
        return `Valor de x1: ${x1} e valor de x2: ${x2}`;
    }
}
exports.default = Bhaskara;
