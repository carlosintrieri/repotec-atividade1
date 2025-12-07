import { Cliente } from "../modelos/cliente";
import { Endereco } from "../modelos/endereco";
import { Telefone } from "../modelos/telefone";
import { Entrada } from "./entrada";

const entrada = new Entrada();
let clientes: Cliente[] = []; // Lista de clientes titulares

// Função para formatar data
function formatarData(data: Date | null): string {
    if (!data) return 'N/A';
    return data.toLocaleDateString('pt-BR');
}

// Função para cadastrar titular
function cadastrarTitular(): void {
    console.log('\n' + '='.repeat(60));
    console.log('>>> CADASTRO DE CLIENTE TITULAR <<<');
    console.log('='.repeat(60) + '\n');

    let cliente = new Cliente();
    cliente.nome = entrada.receberTexto('Nome completo');
    cliente.nomeSocial = entrada.receberTexto('Apelido');
    cliente.dataNascimento = entrada.receberData('Data de nascimento');
    cliente.dataCadastro = new Date();

    // Cadastrar telefones
    console.log('\n--- TELEFONES ---');
    console.log('OBS: Informe a QUANTIDADE de telefones (ex: 1, 2, 3...)');
    const quantidadeTelefones = entrada.receberNumero('Quantos telefones deseja cadastrar?');

    for (let i = 0; i < quantidadeTelefones; i++) {
        console.log(`\n>> Telefone ${i + 1}:`);
        let telefone = new Telefone();
        telefone.ddd = entrada.receberTexto('   DDD (ex: 12)');
        telefone.numero = entrada.receberTexto('   Número (ex: 999999999)');
        cliente.telefones.push(telefone);
    }

    // Cadastrar endereço
    console.log('\n--- ENDEREÇO ---');
    let endereco = new Endereco();
    endereco.rua = entrada.receberTexto('Rua');
    endereco.bairro = entrada.receberTexto('Bairro');
    endereco.cidade = entrada.receberTexto('Cidade');
    endereco.estado = entrada.receberTexto('Estado');
    endereco.pais = entrada.receberTexto('País');
    endereco.codigoPostal = entrada.receberTexto('CEP');
    cliente.endereco = endereco;

    clientes.push(cliente);
    console.log('\n✅ Cliente titular cadastrado com sucesso!');
}

// Função para cadastrar dependente
function cadastrarDependente(): void {
    if (clientes.length === 0) {
        console.log('\n❌ Erro: É necessário cadastrar pelo menos um titular primeiro!');
        return;
    }

    console.log('\n' + '='.repeat(60));
    console.log('>>> CADASTRO DE DEPENDENTE <<<');
    console.log('='.repeat(60) + '\n');

    // Listar titulares disponíveis
    console.log('Titulares cadastrados:');
    clientes.forEach((cli, index) => {
        console.log(`  ${index + 1}. ${cli.nomeSocial} (${cli.nome})`);
    });

    const indiceTitular = entrada.receberNumero('\nEscolha o número do titular') - 1;

    if (indiceTitular < 0 || indiceTitular >= clientes.length) {
        console.log('\n❌ Titular inválido!');
        return;
    }

    const titular = clientes[indiceTitular];

    // Verificar se o titular tem endereço
    if (!titular.endereco) {
        console.log('\n❌ Erro: O titular selecionado não possui endereço cadastrado!');
        return;
    }

    let dependente = new Cliente();
    dependente.nome = entrada.receberTexto('\nNome completo do dependente');
    dependente.nomeSocial = entrada.receberTexto('Apelido do dependente');
    dependente.dataNascimento = entrada.receberData('Data de nascimento do dependente');
    dependente.dataCadastro = new Date();

    // Clonar endereço do titular (PADRÃO PROTOTYPE!)
    console.log('\n✓ Endereço clonado automaticamente do titular (Padrão Prototype)');
    dependente.endereco = titular.endereco.clonar();

    // Clonar telefones do titular (PADRÃO PROTOTYPE!)
    console.log('✓ Telefones clonados automaticamente do titular (Padrão Prototype)');
    titular.telefones.forEach(tel => {
        dependente.telefones.push(tel.clonar());
    });

    dependente.titular = titular;
    titular.dependentes.push(dependente);

    console.log(`\n✅ Dependente "${dependente.nomeSocial}" cadastrado com sucesso!`);
}

// Função para listar todos os clientes
function listarClientes(): void {
    if (clientes.length === 0) {
        console.log('\n📋 Nenhum cliente cadastrado ainda.');
        return;
    }

    console.log('\n' + '='.repeat(60));
    console.log('              LISTA DE CLIENTES');
    console.log('='.repeat(60));

    clientes.forEach((cliente, index) => {
        console.log(`\n┌─────────────────────────────────────────────────────────┐`);
        console.log(`│         CLIENTE TITULAR ${index + 1}                              │`);
        console.log(`└─────────────────────────────────────────────────────────┘`);
        console.log(`Nome:              ${cliente.nome}`);
        console.log(`Apelido:       ${cliente.nomeSocial}`);
        console.log(`Data Nascimento:   ${formatarData(cliente.dataNascimento)}`);
        console.log(`Data Cadastro:     ${formatarData(cliente.dataCadastro)}`);

        console.log('\n📞 Telefones:');
        cliente.telefones.forEach((tel, idx) => {
            console.log(`   ${idx + 1}. (${tel.ddd}) ${tel.numero}`);
        });

        if (cliente.endereco) {
            console.log('\n🏠 Endereço:');
            console.log(`   ${cliente.endereco.rua}, ${cliente.endereco.bairro}`);
            console.log(`   ${cliente.endereco.cidade} - ${cliente.endereco.estado}`);
            console.log(`   ${cliente.endereco.pais} - CEP: ${cliente.endereco.codigoPostal}`);
        }

        // Listar dependentes
        if (cliente.dependentes.length > 0) {
            console.log(`\n👥 Dependentes (${cliente.dependentes.length}):`);

            cliente.dependentes.forEach((dep, depIndex) => {
                console.log(`\n   ┌──────────────────────────────────────────────────┐`);
                console.log(`   │ Dependente ${depIndex + 1}                                      │`);
                console.log(`   └──────────────────────────────────────────────────┘`);
                console.log(`   Nome:              ${dep.nome}`);
                console.log(`   Apelido:       ${dep.nomeSocial}`);
                console.log(`   Data Nascimento:   ${formatarData(dep.dataNascimento)}`);

                if (dep.telefones.length > 0) {
                    console.log('\n   📞 Telefones (clonados):');
                    dep.telefones.forEach((tel, idx) => {
                        console.log(`      ${idx + 1}. (${tel.ddd}) ${tel.numero}`);
                    });
                }

                if (dep.endereco) {
                    console.log('\n   🏠 Endereço (clonado):');
                    console.log(`      ${dep.endereco.rua}, ${dep.endereco.bairro}`);
                    console.log(`      ${dep.endereco.cidade} - ${dep.endereco.estado}`);
                }
            });
        } else {
            console.log(`\n👥 Nenhum dependente cadastrado.`);
        }
    });

    console.log('\n' + '='.repeat(60));
}

// Menu principal
function exibirMenu(): void {
    console.log('\n' + '='.repeat(60));
    console.log('       SISTEMA ATLANTIS - CADASTRO DE CLIENTES');
    console.log('='.repeat(60));

    if (clientes.length === 0) {
        console.log('\n⚠️  Nenhum titular cadastrado ainda.');
        console.log('    Você precisa cadastrar pelo menos um titular primeiro!\n');
        console.log('1 - Cadastrar Titular');
        console.log('0 - Sair');
    } else {
        console.log('\n1 - Cadastrar Titular');
        console.log('2 - Cadastrar Dependente');
        console.log('3 - Listar Todos os Clientes');
        console.log('0 - Sair');
    }

    console.log('='.repeat(60));
}

// Loop principal do programa
function main(): void {
    let continuar = true;

    while (continuar) {
        exibirMenu();
        const opcao = entrada.receberNumero('\nEscolha uma opção');

        switch (opcao) {
            case 1:
                cadastrarTitular();
                break;
            case 2:
                if (clientes.length === 0) {
                    console.log('\n❌ Opção inválida! Cadastre um titular primeiro.');
                } else {
                    cadastrarDependente();
                }
                break;
            case 3:
                if (clientes.length === 0) {
                    console.log('\n❌ Opção inválida! Cadastre um titular primeiro.');
                } else {
                    listarClientes();
                }
                break;
            case 0:
                console.log('\n👋 Encerrando o sistema...');
                console.log('✅ Obrigado por usar o Sistema Atlantis!\n');
                continuar = false;
                break;
            default:
                console.log('\n❌ Opção inválida! Tente novamente.');
        }
    }
}

// Iniciar o programa
main(); 3
