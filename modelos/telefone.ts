import { Prototipo } from "../interfaces/prototipo"

export class Telefone implements Prototipo {
    public ddd: string = ''
    public numero: string = ''

    public clonar(): Telefone {
        let telefone = new Telefone()
        telefone.ddd = this.ddd
        telefone.numero = this.numero
        return telefone
    }
}