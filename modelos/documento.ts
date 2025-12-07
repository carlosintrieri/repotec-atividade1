import { TipoDocumento } from "../enumeracoes/tipoDocumento"

export class Documento {
    public numero: string = ''
    public tipo!: TipoDocumento
    public dataExpedicao: Date | null = null
}