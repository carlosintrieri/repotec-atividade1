import promptSync from "prompt-sync";

export default class Entrada {
    private prompt = promptSync();

    public receberNumero(mensagem: string): number {
        const valor = this.prompt(`${mensagem}: `);
        const numero = Number(valor);
        if (isNaN(numero)) {
            throw new Error("Valor informado não é um número.");
        }
        return numero;
    }

    public receberTexto(mensagem: string): string {
        return this.prompt(`${mensagem}: `);
    }

    public receberData(mensagem: string): Date {
        const texto = this.prompt(`${mensagem}, no padrão dd/MM/yyyy: `);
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