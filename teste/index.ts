import { Cliente } from "../modelos/cliente";
import { Endereco } from "../modelos/endereco";
import { Telefone } from "../modelos/telefone";
import { Entrada } from "./entrada";
import * as fs from 'fs';
import * as path from 'path';

const entrada = new Entrada();
const caminhoArquivo = path.join(__dirname, '../../dados/clientes.json');

// Carregar dados salvos
function carregarDados(): Cliente[] {
    try {
        const pastaDados = path.dirname(caminhoArquivo);
        if (!fs.existsSync(pastaDados)) {
            fs.mkdirSync(pastaDados, { recursive: true });
        }

        if (fs.existsSync(caminhoArquivo)) {
            const dados = fs.readFileSync(caminhoArquivo, 'utf-8');
            const clientesJson = JSON.parse(dados);
            console.log(`✓ ${clientesJson.length} cliente(s) carregado(s).\n`);
            return clientesJson.map((c: any) => reconstruirCliente(c));
        }
    } catch (erro) {
        console.error('Erro ao carregar dados:', erro);
    }
    return [];
}

// Reconstruir cliente do JSON
function reconstruirCliente(dados: any): Cliente {
    const cliente = new Cliente();
    Object.assign(cliente, {
        nome: dados.nome,
        nomeSocial: dados.nomeSocial,
        dataNascimento: new Date(dados.dataNascimento),
        dataCadastro: new Date(dados.dataCadastro),
        telefones: [],
        dependentes: [],
        endereco: null as any,
        titular: undefined
    });

    if (dados.endereco) {
        const end = new Endereco();
        Object.assign(end, {
            rua: dados.endereco.rua,
            bairro: dados.endereco.bairro,
            cidade: dados.endereco.cidade,
            estado: dados.endereco.estado,
            pais: dados.endereco.pais,
            codigoPostal: dados.endereco.codigoPostal
        });
        cliente.endereco = end;
    }

    if (dados.telefones && Array.isArray(dados.telefones)) {
        dados.telefones.forEach((t: any) => {
            const tel = new Telefone();
            Object.assign(tel, {
                ddd: t.ddd,
                numero: t.numero
            });
            cliente.telefones.push(tel);
        });
    }

    if (dados.dependentes && Array.isArray(dados.dependentes)) {
        dados.dependentes.forEach((d: any) => {
            const dep = reconstruirCliente(d);
            dep.titular = cliente;
            cliente.dependentes.push(dep);
        });
    }

    return cliente;
}

// Salvar dados
function salvarDados(clientes: Cliente[]): void {
    try {
        const titulares = clientes.filter(c => c.titular === undefined);
        const dados = JSON.stringify(titulares, null, 2);
        fs.writeFileSync(caminhoArquivo, dados, 'utf-8');
        console.log('✓ Dados salvos com sucesso!');
    } catch (erro) {
        console.error('Erro ao salvar dados:', erro);
    }
}

// Função para formatar data
function formatarData(data: Date | null): string {
    if (!data) return 'N/A';
    return data.toLocaleDateString('pt-BR');
}

// Função para cadastrar titular
function cadastrarTitular(clientes: Cliente[]): void {
    console.log('\n>>> CADASTRO DE CLIENTE TITULAR <<<\n');

    let cliente = new Cliente();
    cliente.nome = entrada.receberTexto('Nome completo');
    cliente.nomeSocial = entrada.receberTexto('Nome social');
    cliente.dataNascimento = entrada.receberData('Data de nascimento');
    cliente.dataCadastro = new Date();

    console.log('\n--- TELEFONES ---');
    const qtdTel = entrada.receberNumero('Quantos telefones?');
    for (let i = 0; i < qtdTel; i++) {
        console.log(`\nTelefone ${i + 1}:`);
        let telefone = new Telefone();
        telefone.ddd = entrada.receberTexto('  DDD');
        telefone.numero = entrada.receberTexto('  Número');
        cliente.telefones.push(telefone);
    }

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
    console.log('\n✅ Titular cadastrado com sucesso!');
}

// Função para cadastrar dependente
function cadastrarDependente(clientes: Cliente[]): void {
    const titulares = clientes.filter(c => c.titular === undefined);

    if (titulares.length === 0) {
        console.log('\n❌ Nenhum titular cadastrado!');
        return;
    }

    console.log('\n>>> CADASTRO DE DEPENDENTE <<<\n');
    console.log('Titulares:');
    titulares.forEach((t, i) => console.log(`${i + 1} - ${t.nomeSocial}`));

    const idx = entrada.receberNumero('\nEscolha o titular') - 1;
    if (idx < 0 || idx >= titulares.length) {
        console.log('❌ Titular inválido!');
        return;
    }

    const titular = titulares[idx];

    if (!titular.endereco) {
        console.log('❌ O titular não possui endereço cadastrado!');
        return;
    }

    let dependente = new Cliente();
    dependente.nome = entrada.receberTexto('\nNome do dependente');
    dependente.nomeSocial = entrada.receberTexto('Nome social do dependente');
    dependente.dataNascimento = entrada.receberData('Data de nascimento');
    dependente.dataCadastro = new Date();

    dependente.endereco = titular.endereco.clonar();
    titular.telefones.forEach(t => dependente.telefones.push(t.clonar()));

    dependente.titular = titular;
    titular.dependentes.push(dependente);
    clientes.push(dependente);

    console.log('\n✅ Dependente cadastrado com sucesso!');
}

// Função para listar clientes
function listarClientes(clientes: Cliente[]): void {
    if (clientes.length === 0) {
        console.log('\n📋 Nenhum cliente cadastrado.');
        return;
    }

    const titulares = clientes.filter(c => c.titular === undefined);

    titulares.forEach((cliente, i) => {
        console.log(`\n${'='.repeat(60)}`);
        console.log(`TITULAR ${i + 1}: ${cliente.nomeSocial}`);
        console.log(`${'='.repeat(60)}`);
        console.log(`Nome: ${cliente.nome}`);
        console.log(`Nascimento: ${formatarData(cliente.dataNascimento)}`);
        console.log(`Cadastro: ${formatarData(cliente.dataCadastro)}`);

        if (cliente.telefones.length > 0) {
            console.log('\nTelefones:');
            cliente.telefones.forEach((t, idx) =>
                console.log(`  ${idx + 1}. (${t.ddd}) ${t.numero}`)
            );
        }

        if (cliente.endereco) {
            console.log('\nEndereço:');
            console.log(`  ${cliente.endereco.rua}, ${cliente.endereco.bairro}`);
            console.log(`  ${cliente.endereco.cidade} - ${cliente.endereco.estado}`);
        }

        if (cliente.dependentes.length > 0) {
            console.log(`\n👥 Dependentes: ${cliente.dependentes.length}`);
            cliente.dependentes.forEach((dep, j) => {
                console.log(`\n  ${j + 1}. ${dep.nomeSocial} (${dep.nome})`);
            });
        }
    });
    console.log(`\n${'='.repeat(60)}`);
}

// Menu principal
function exibirMenu(): void {
    console.log('\n' + '='.repeat(60));
    console.log('       SISTEMA ATLANTIS - CADASTRO DE CLIENTES');
    console.log('='.repeat(60));
    console.log('1 - Cadastrar Titular');
    console.log('2 - Cadastrar Dependente');
    console.log('3 - Listar Clientes');
    console.log('0 - Sair');
    console.log('='.repeat(60));
}

// Main
function main(): void {
    let clientes = carregarDados();
    let continuar = true;

    while (continuar) {
        exibirMenu();
        const opcao = entrada.receberNumero('\nEscolha uma opção');

        switch (opcao) {
            case 1:
                cadastrarTitular(clientes);
                salvarDados(clientes);
                break;
            case 2:
                cadastrarDependente(clientes);
                salvarDados(clientes);
                break;
            case 3:
                listarClientes(clientes);
                break;
            case 0:
                salvarDados(clientes);
                console.log('\n👋 Até logo!\n');
                continuar = false;
                break;
            default:
                console.log('❌ Opção inválida!');
        }
    }
}

main();