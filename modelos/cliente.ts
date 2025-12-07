import { Documento } from "./documento"
import { Endereco } from "./endereco"
import { Telefone } from "./telefone"

export class Cliente {
    public nome: string = ''
    public nomeSocial: string = ''
    public dataNascimento: Date | null = null
    public dataCadastro: Date | null = null
    public telefones: Telefone[] = []
    public endereco: Endereco | null = null
    public documentos: Documento[] = []
    public dependentes: Cliente[] = []
    public titular: Cliente | null = null
}