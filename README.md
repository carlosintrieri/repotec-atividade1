# 🏊 ATLANTIS WATER PARK - Sistema de Gestão de Clientes (ATVI)

## 📋 Sobre o Projeto

Sistema CLI (linha de comando) para gestão de clientes de um parque aquático, desenvolvido em **TypeScript** aplicando os padrões de projeto **Singleton** e **Strategy** com princípios SOLID.

**Disciplina:** Técnicas de Programação  
**Atividade:** ATVI - Sistema Atlantis Water Park (Atividade 1)  
**Tecnologia:** TypeScript + Node.js  
**Padrões:** Singleton, Strategy, Prototype

---

## 🎯 Funcionalidades

### ✅ **CRUD Completo de Clientes**
- **Cadastro Titular**
- **Cadastro Dependente**

### 👥 **Sistema de Titulares e Dependentes**
- Titular: Cliente principal (sem titular vinculado)
- Dependente: Cliente vinculado a um titular
- Listar dependentes de um titular específico
- Consultar titular de um dependente específico

### 📝 **Gestão de Dados**
- Documentos (CPF, RG, Passaporte)
- Telefones (múltiplos por cliente)
- Endereços (clonáveis via Prototype)

---

## 🛠️ Tecnologias e Dependências

### **Runtime**
- **Node.js** 16+ 
- **TypeScript** 5.9.3

### **Dependências**
```json
{
  "dependencies": {
    "prompt-sync": "^4.2.0"
  },
  "devDependencies": {
    "@types/node": "^20.10.5",
    "@types/prompt-sync": "^4.2.3",
    "ts-node": "^10.9.2",
    "typescript": "^5.9.3"
  }
}
```

**prompt-sync:** Biblioteca para capturar entrada do usuário no terminal  
**ts-node:** Executa TypeScript diretamente sem compilar  
**@types/*:** Definições de tipos TypeScript

---

## 📦 Instalação

### **1. Clonar Repositório**

```bash
git clone https://github.com/gerson-pn/atvi-atlantis.git
cd atvi-atlantis
```

### **2. Criar/Verificar Arquivos de Configuração**

#### **2.1 - Criar `tsconfig.json`**

Na raiz do projeto, crie ou verifique o arquivo `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "moduleResolution": "node",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "types": ["node"]
  }
}
```

#### **2.2 - Criar `package.json`**

Se ainda não existir, crie o `package.json`:

```json
{
  "name": "atlantis-water-park",
  "version": "1.0.0",
  "description": "Sistema de gestão de clientes - ATVI",
  "main": "dist/app/app.js",
  "scripts": {
    "start": "ts-node src/ts/app/app.ts",
    "build": "tsc",
    "dev": "ts-node src/ts/app/app.ts"
  },
  "keywords": ["typescript", "atlantis", "singleton", "strategy", "prototype"],
  "author": "Estudante - Técnicas de Programação",
  "license": "MIT",
  "devDependencies": {
    "@types/node": "^20.10.5",
    "@types/prompt-sync": "^4.2.3",
    "ts-node": "^10.9.2",
    "typescript": "^5.9.3"
  },
  "dependencies": {
    "prompt-sync": "^4.2.0"
  }
}
```

### **3. Instalar Dependências**

```bash
# Instalar todas as dependências
npm install

# Se necessário, instalar tipos do Node.js separadamente
npm install @types/node --save-dev

# Se necessário, instalar tipos do prompt-sync separadamente
npm install @types/prompt-sync --save-dev
```

**O que é instalado:**
- **TypeScript** (compilador)
- **ts-node** (executor direto de TypeScript)
- **prompt-sync** (captura entrada do usuário no terminal)
- **@types/node** (tipos TypeScript para APIs do Node.js)
- **@types/prompt-sync** (tipos TypeScript para prompt-sync)

---

## ▶️ Executar o Sistema

### **Opção 1: Executar diretamente (Desenvolvimento)**

```bash
npm start
```

ou

```bash
npx ts-node src/ts/app/app.ts


ou

npm run dev
```

### **Opção 2: Compilar e executar**

```bash
# Compilar TypeScript → JavaScript
npx tsc

# Executar compilado
node dist/app/app.js
```

---

## 🎨 Padrões de Projeto

### **1. Singleton - Armazém**

**Propósito:** Garantir uma única instância do gerenciador de dados.

**Implementação:**
```typescript
export default class Armazem {
    private static instanciaUnica: Armazem;
    private clientes: Cliente[] = [];
    
    // Construtor privado
    private constructor() {}
    
    // Ponto de acesso global
    public static get InstanciaUnica(): Armazem {
        if (!Armazem.instanciaUnica) {
            Armazem.instanciaUnica = new Armazem();
        }
        return Armazem.instanciaUnica;
    }
}
```

**Uso:**
```typescript
const armazem = Armazem.InstanciaUnica;
armazem.Clientes.push(novoCliente);
```

---

### **2. Strategy - Menu e Processo**

**Propósito:** Definir família de algoritmos intercambiáveis.

**Componentes:**

**Interface Strategy:**
```typescript
export default interface Menu {
    mostrar(): void;
}
```

**Context Abstrato:**
```typescript
export default abstract class Processo {
    protected menu!: Menu;
    abstract processar(): void;
}
```

**Strategy Concreta:**
```typescript
export default class CadastroCliente extends Processo {
    processar(): void {
        // Implementação específica
    }
}
```

**Uso:**
```typescript
let processo: Processo = new CadastroCliente();
processo.processar();
```

---

### **3. Prototype - Endereço**

**Propósito:** Clonar objetos sem dependência de classes concretas.

**Implementação:**
```typescript
export default class Endereco implements Prototipo {
    public clonar(): Endereco {
        return new Endereco(
            this.rua,
            this.bairro,
            this.cidade,
            this.estado,
            this.pais,
            this.codigoPostal
        );
    }
}
```

**Uso ao cadastrar dependente:**
```typescript
dependente.Endereco = titular.Endereco.clonar();
```

---

## 🔄 Processos Principais

### **1. Cadastro de Titular**
```
Menu → Opção 1
  ↓
Solicita: nome, apelido, data nascimento
  ↓
Cadastra documentos (CPF/RG/Passaporte)
  ↓
Cadastra telefones
  ↓
Cadastra endereço
  ↓
Salva no Armazém Singleton
```

### **2. Cadastro de Dependente**
```
Menu → Opção 2
  ↓
Lista titulares disponíveis
  ↓
Seleciona titular
  ↓
Solicita dados do dependente
  ↓
Clona endereço do titular (Prototype)
  ↓
Vincula ao titular
  ↓
Salva no Armazém
```

### **3. Listagem**
```
Menu → Opção 3
  ↓
Mostra todos os titulares
  ↓
Para cada titular, mostra dependentes
```

### **4. Modificação**
```
Menu → Opção 4
  ↓
Seleciona cliente
  ↓
Submenu de modificação:
  - Alterar nome
  - Alterar documentos
  - Alterar telefones
  - Alterar endereço
```

### **5. Remoção**
```
Menu → Opção 5
  ↓
Lista clientes
  ↓
Seleciona cliente
  ↓
Confirmação
  ↓
Remove do Armazém
```

---

## 📂 Estrutura do Projeto

```
atvi-atlantis/
├── src/ts/
│   ├── abstracoes/
│   │   └── processo.ts           # Classe abstrata Processo
│   ├── app/
│   │   └── app.ts               # Aplicação principal
│   ├── dominio/
│   │   └── armazem.ts           # Singleton - Armazém
│   ├── enumeracoes/
│   │   └── TipoDocumento.ts     # Enum CPF/RG/Passaporte
│   ├── impressores/
│   │   ├── impressorCliente.ts
│   │   └── impressorDocumento.ts
│   ├── interfaces/
│   │   ├── menu.ts              # Interface Strategy
│   │   └── prototipo.ts         # Interface Prototype
│   ├── io/
│   │   └── entrada.ts           # Captura entrada usuário
│   ├── menus/
│   │   ├── menuPrincipal.ts
│   │   └── ...                  # Outros menus
│   ├── modelos/
│   │   ├── cliente.ts
│   │   ├── documento.ts
│   │   ├── endereco.ts          # Implementa Prototype
│   │   └── telefone.ts
│   └── processos/
│       ├── cadastroCliente.ts
│       ├── listagemClientes.ts
│       ├── modificarCliente.ts
│       └── removerCliente.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🧪 Como Testar

### **Teste 1: Cadastrar Titular**
```bash
npm start
# Menu → 1
# Preencher dados solicitados
# Verificar cadastro com opção 3 (Listar)
```

### **Teste 2: Cadastrar Dependente**
```bash
# Menu → 2
# Selecionar titular
# Preencher dados do dependente
# Verificar na listagem (opção 3)
```

### **Teste 3: Modificar Cliente**
```bash
# Menu → 4
# Selecionar cliente
# Escolher dado a modificar
# Verificar mudança com opção 3
```

### **Teste 4: Remover Cliente**
```bash
# Menu → 5
# Selecionar cliente
# Confirmar remoção
# Verificar com opção 3
```

---

## 🎓 Conceitos Aplicados

### **Orientação a Objetos**
- Encapsulamento (atributos privados)
- Herança (Processo abstrato)
- Polimorfismo (diferentes processos)
- Abstração (interfaces)

### **SOLID Principles**
- **S** - Cada classe tem uma responsabilidade
- **O** - Extensível via herança
- **L** - Processos intercambiáveis
- **I** - Interfaces segregadas
- **D** - Dependência de abstrações

---

## 🐛 Solução de Problemas

### **Erro: Cannot find module 'prompt-sync'**
```bash
npm install prompt-sync
npm install @types/prompt-sync --save-dev
```

### **Erro: Cannot find name 'console' ou tipos do Node.js**
```bash
# Instalar tipos do Node.js
npm install @types/node --save-dev

# Verificar tsconfig.json tem "types": ["node"]
```

### **Erro: tsc command not found**
```bash
npm install -g typescript
# ou usar npx tsc
```

### **Erro: tsconfig.json não encontrado**
```bash
# Criar tsconfig.json na raiz conforme seção de instalação (Passo 2.1)
```

### **Entrada não funciona**
```bash
# Certifique-se que prompt-sync está instalado
npm install prompt-sync
npm install @types/prompt-sync --save-dev
```

### **TypeScript não compila**
```bash
# Verificar tsconfig.json existe
ls tsconfig.json

# Verificar se está configurado corretamente (ver Passo 2.1)
cat tsconfig.json

# Recompilar
npx tsc --build --force
```

---

## 📚 Referências

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Design Patterns - Refactoring Guru](https://refactoring.guru/design-patterns)
- Gamma, E. et al. - Design Patterns: Elements of Reusable Object-Oriented Software

---

## ✅ Checklist de Requisitos (ATVI)

- [x] Padrão Singleton implementado (Armazém)
- [x] Padrão Strategy implementado (Menu + Processo)
- [x] Padrão Prototype implementado (Endereço)
- [x] CRUD completo de clientes
- [x] Sistema de titulares e dependentes
- [x] Listar dependentes de titular
- [x] Consultar titular de dependente
- [x] Princípios SOLID aplicados
- [x] Interface CLI funcional

---

**Desenvolvido para a disciplina de Técnicas de Programação** 🎓  
**Versão:** 1.0 (ATVI - Atividade 1)
