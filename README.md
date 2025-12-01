# Atividade 1: Atlantis Water Park


Pré-requisitos

Node.js (versão 14 ou superior)
TypeScript (para compilação)
prompt-sync (para entrada de dados via terminal)

Instalação

Instale as dependências:

bashnpm install prompt-sync
npm install -D @types/prompt-sync typescript

Crie o arquivo de configuração do TypeScript (tsconfig.json):

json{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node"
  },
  "include": ["**/*.ts"],
  "exclude": ["node_modules", "dist"]
}


Como executar o projeto:

cd teste

tsc-node index.ts

Isso gerará a saída abaixo:

Exemplo de Saída
Ao executar o programa, você verá uma saída similar a:
--------- Lista de Clientes ---------

Cliente {
  nome: 'Pedro de Alcântara João Carlos Leopoldo Salvador',
  nomeSocial: 'Dom Pedro II',
  dataNascimento: 1825-12-02T03:00:00.000Z,
  dataCadastro: 1840-07-23T03:00:00.000Z,
  telefones: [
    Telefone { ddd: '012', numero: '921035634' },
    Telefone { ddd: '012', numero: '36486271' }
  ],
  endereco: Endereco {
    rua: 'R. do Catete',
    bairro: 'Copacabana',
    cidade: 'Rio de Janeiro',
    estado: 'Rio de Janeiro',
    pais: 'Brasil',
    codigoPostal: '22220-000'
  },
  documentos: [],
  dependentes: [Cliente],
  titular: undefined
}

--------- Lista de Dependentes ---------

Cliente {
  nome: 'Isabel Cristina Leopoldina Augusta Micaela',
  nomeSocial: 'Princesa Isabel',
  // ... demais informações
}