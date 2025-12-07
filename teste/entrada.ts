import promptSync from "prompt-sync";

const prompt = promptSync();

export class Entrada {

    public receberNumero(mensagem: string): number {
        const valor = prompt(`${mensagem}: `);
        const numero = Number(valor);
        if (isNaN(numero)) {
            throw new Error("Valor informado não é um número.");
        }
        return numero;
    }

    public receberTexto(mensagem: string): string {
        return prompt(`${mensagem}: `);
    }

    public receberData(mensagem: string): Date {
        const texto = prompt(`${mensagem}, no padrão dd/MM/yyyy: `);
        const partes = texto.split('/');

        if (partes.length !== 3) {
            throw new Error("Data inválida");
        }

        const dia = Number(partes[0]);
        const mes = Number(partes[1]);
        const ano = Number(partes[2]);

        if (isNaN(dia) || isNaN(mes) || isNaN(ano)) {
            throw new Error("Data inválida");
        }

        return new Date(ano, mes - 1, dia);
    }
}