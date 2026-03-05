"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Calculo_1 = __importDefault(require("./Calculo"));
class Radiciacao extends Calculo_1.default {
    calcular(numero1, numero2) {
        let resposta = 0;
        while (Math.pow(resposta, numero2) < numero1) {
            resposta++;
        }
        if (Math.pow(resposta, numero2) === numero1) {
            return resposta;
        }
        return -1;
    }
}
exports.default = Radiciacao;
