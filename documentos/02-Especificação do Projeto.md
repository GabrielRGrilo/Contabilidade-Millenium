# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="01-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário.

## Usuários

| Tipo de Usuário   | Descrição                                                                                        | Responsabilidades                                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Administrador** | Responsável por gerenciar o sistema e as empresas cadastradas.                                   | Cadastrar empresas, cadastrar usuários para empresas, fazer upload de arquivos (guias e documentos), gerenciar logs do sistema, enviar mensagens sobre cadastro de documentos.       |
| **Cliente**       | Usuário final que utiliza o sistema para acessar documentos e guias da empresa de contabilidade. | Fazer login na área restrita, fazer download de arquivos (guias e documentos), solicitar documentos, visualizar histórico de documentos, filtrar e ordenar documentos por atributos. |
| **Visitante**     | Usuário não autenticado que acessa o site da empresa.                                            | Enviar formulário de contato, entrar em contato via WhatsApp.                                                                                                                        |

## Arquitetura e Tecnologias

### Tecnologias

1. Frontend
   - Website (Landing Page)
     - Tecnologias: HTML, CSS, JavaScript, Bootstrap, HTMX
   - Área Logada do Escritório
     - Tecnologias: ReactJS, Bootstrap
   - Área Logada dos Clientes
     - Tecnologias: ReactJS, Bootstrap
2. Backend (REST API)
   - Tecnologias: Node.js e Express.js
3. Banco de Dados
   - Tecnologia: PostgreSQL
4. Logs de Sistema
   - Tecnologia: PostgreSQL
5. Envio de E-mails
   - Tecnologia: Nodemailer (SMTP)
6. Hospedagem e Infraestrutura
   - Tecnologia: Azure ou VPS (à definir)

### Arquitetura da Solução

![Arquitetura da Solução](img/arquitetura_solucao.png)

## Project Model Canvas

![Project Model Canvas](img/ProjectModelCanvas-Millenium.png)

> **Links Úteis**:
> Disponíveis em material de apoio do projeto

## Requisitos

As tabelas a seguir apresentam os requisitos funcionais e não funcionais que definem o escopo do projeto. O levantamento desses requisitos foi realizado por meio de conversas via WhatsApp e Teams com o stakeholder responsável, para entender as necessidades do sistema, e reuniões com a equipe de desenvolvimento, garantindo viabilidade técnica. A priorização dos requisitos considerou a criticidade para o funcionamento do sistema, a experiência do usuário e os desafios técnicos envolvidos.

### Requisitos Funcionais

| Requisito | Descrição                                                                                                                | Escopo      | Prioridade |
|-----------|--------------------------------------------------------------------------------------------------------------------------|-------------|------------|
| RF-01     | Permitir envio de formulário de contato por qualquer usuário                                                             | Site        | ALTA       |
| RF-02     | Permitir contato por meio do whatsapp                                                                                    | Site        | ALTA       |
| RF-03     | Permitir login para acesso à área restrita                                                                               | Site        | ALTA       |
| RF-04     | Painel de Usuários (tela inicial)                                                                                        | App Cliente | ALTA       |
| RF-05     | Permitir Cliente fazer download de arquivos                                                                              | App Cliente | ALTA       |
| RF-06     | Permitir Cliente solicitar documentos                                                                                    | App Cliente | ALTA       |
| RF-07     | Permitir Cliente visualizar documentos                                                                                   | App Cliente | ALTA       |
| RF-08     | Permitir Cliente visualizar solicitações de documentos                                                                   | App Cliente | MÉDIA      |
| RF-09     | Permitir Cliente filtrar documentos por qualquer dos seus atributos                                                      | App Cliente | MÉDIA      |
| RF-10     | Permitir Cliente ordenar documentos por qualquer dos seus atributos                                                      | App Cliente | MÉDIA      |
| RF-11     | Permitir Cliente visualizar documentos com vencimento próximo                                                            | App Cliente | MÉDIA      |
| RF-12     | Painel do Administrador (tela inicial)                                                                                   | App Admin   | ALTA       |
| RF-13     | Permitir Administrador listar empresas                                                                                   | App Admin   | MÉDIA      |
| RF-14     | Permitir Administrador cadastrar empresa                                                                                 | App Admin   | ALTA       |
| RF-15     | Permitir Administrador editar empresa                                                                                    | App Admin   | ALTA       |
| RF-16     | Permitir Administrador inativar empresa                                                                                  | App Admin   | ALTA       |
| RF-17     | Permitir Administrador listar usuários para empresa                                                                      | App Admin   | MÉDIA      |
| RF-18     | Permitir Administrador cadastrar usuário para empresa                                                                    | App Admin   | ALTA       |
| RF-19     | Permitir Administrador editar usuário para empresa                                                                       | App Admin   | ALTA       |
| RF-20     | Permitir Administrador inativar usuário para empresa                                                                     | App Admin   | ALTA       |
| RF-21     | Permitir Administrador fazer upload de documentos                                                                        | App Admin   | ALTA       |
| RF-22     | Permitir Administrador editar documentos                                                                                 | App Admin   | MÉDIA      |
| RF-23     | Permitir Administrador filtrar documentos por qualquer dos seus atributos                                                | App Admin   | MÉDIA      |
| RF-24     | Permitir Administrador ordenar documentos por qualquer dos seus atributos                                                | App Admin   | MÉDIA      |
| RF-25     | Permitir Administrador visualizar solicitação de documentos                                                              | App Admin   | MÉDIA      |
| RF-26     | Permitir Administrador alterar status da solicitação de documentos                                                       | App Admin   | MÉDIA      |
| RF-27     | Criar logs de sistema Back e funções do Front (solicitações, envios, downloads, etc)                                     | Sistema     | ALTA       |
| RF-28     | Enviar mensagem avisando cadastro de documentos com vencimento                                                           | Sistema     | ALTA       |
| RF-29     | Criar rotina para excluir arquivos com + de 3 meses                                                                      | Sistema     | MÉDIA      |
| RF-30     | Criar componente de tela base compartilhada                                                                              | Geral       | MÉDIA      |
| RF-31     | Permitir o usuário criar nova senha                                                                                      | Sistema     | MÉDIA      |
| RF-32     | Enviar email pedindo para usuário criar uma nova senha                                                                   | Sistema     | MÉDIA      |
| RF-33     | Enviar mail para cliente quando documento for enviado                                                                    | Sistema     | MÉDIA      |
| RF-34     | Enviar email para administrador quando documento for solicitado                                                          | App Admin   | MÉDIA      |
| RF-35     | Inserir ordenação tabelas Admin (dashboard; clientes; solicitações) e User (dashboard; minhas solicitações)              | App Admin   | MÉDIA      |
| RF-36     | Inserir filtro nas tabelas Admin (solicitações) e User (minhas solicitações)                                             | App Cliente | MÉDIA      |
| RF-37     | Implementar layout da tela de logs de sistema                                                                            | App Admin   | ALTA       |
| RF-38     | Criar manual de utilização do sistema                                                                                    | Geral       | BAIXA      |
| RF-39     | Padronizar altura das tabelas do sistema [User e Admin: Dashboard, Documentos e Minhas solicitações (User: panelClient)] | Geral       | MÉDIA      |

### Requisitos Não Funcionais

| Requisito | Descrição                                                                                                                                                  | Escopo           | Prioridade |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | ---------- |
| RNF-01    | Os usuários devem ser autenticados através de login com e-mail e senha, com opção de recuperação de senha via e-mail.                                      | Segurança        | ALTA       |
| RNF-02    | As permissões devem ser diferenciadas entre usuário comum (acesso apenas aos seus documentos) e admin (gestão de guias e usuários).                        | Segurança        | ALTA       |
| RNF-03    | O sistema deve armazenar senhas usando um algoritmo de hash seguro (ex: bcrypt).                                                                           | Segurança        | ALTA       |
| RNF-04    | A interface deve ser responsiva, permitindo acesso via desktop, tablet e mobile sem perda de funcionalidades.                                              | Usabilidade      | ALTA       |
| RNF-05    | O layout deve seguir princípios de UX/UI, sendo intuitivo e de fácil navegação, com menus e botões acessíveis.                                             | Usabilidade      | ALTA       |
| RNF-06    | O sistema deve suportar arquivos PDF para visualização e download das guias.                                                                               | Compatibilidade  | ALTA       |
| RNF-07    | O banco de dados deve ser capaz de suportar aumento progressivo de usuários e documentos, garantindo desempenho adequado mesmo com grande volume de dados. | Escalabilidade   | ALTA       |
| RNF-08    | Todas as ações críticas (downloads, uploads, alterações de documentos) devem ser registradas em logs, com rastreabilidade de usuário e timestamp.          | Auditoria & Logs | ALTA       |

## Restrições

O projeto está sujeito a algumas restrições que devem ser consideradas durante seu desenvolvimento. Essas restrições garantem que o escopo seja mantido dentro dos parâmetros estabelecidos para viabilidade e conformidade.

| Requisito | Descrição                                                                                                                                                                                           |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RE-01     | O projeto deverá ser entregue no final do semestre letivo.                                                                                                                                          |
| RE-02     | A equipe não pode subcontratar o desenvolvimento do trabalho.                                                                                                                                       |
| RE-03     | A aplicação só poderá ser lançada se os requisitos de funcionalidade e acessibilidade quando forem atendidas.                                                                                       |
| RE-04     | Não é permitido a remuneração financeira para a equipe durante a execução deste trabalho acadêmico.                                                                                                 |
| RE-05     | As tecnologias ou software utilizados no projeto devem estar em conformidade com licenças específicas (por exemplo, licenças de código aberto) e não podem infringir direitos autorais ou licenças. |

## Diagrama de Caso de Uso

![Diagrama de caso de uso](img/Diagrama-de-caso-de-uso.png)

## Projeto da Base de Dados

### Esquema Relacional

![Esquema Relacional](img/esquema_relacional.png)

### Modelo Físico

```
CREATE TYPE tipo_usuario_enum AS ENUM ('admin', 'usuario');

CREATE TABLE Usuario (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha_hash TEXT NOT NULL,
    tipo_usuario tipo_usuario_enum NOT NULL,
    cliente_id INT NULL,
    FOREIGN KEY (cliente_id) REFERENCES Cliente(id) ON DELETE SET NULL
);

CREATE TABLE Cliente (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    cpf_cnpj VARCHAR(20) UNIQUE NOT NULL,
    telefone VARCHAR(20),
    email VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE Area (
    id SERIAL PRIMARY KEY,
    descricao VARCHAR(255) NOT NULL
);

CREATE TABLE Tipo (
    id SERIAL PRIMARY KEY,
    area_id INT NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    FOREIGN KEY (area_id) REFERENCES Area(id) ON DELETE CASCADE
);

CREATE TABLE Documento (
    id SERIAL PRIMARY KEY,
    cliente_id INT NOT NULL,
    area_id INT NOT NULL,
    tipo_id INT NOT NULL,
    nome_arquivo VARCHAR(255) NOT NULL,
    caminho_arquivo TEXT NOT NULL,
    vencimento DATE NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    acessado_em TIMESTAMP NULL,
    FOREIGN KEY (cliente_id) REFERENCES Cliente(id) ON DELETE CASCADE,
    FOREIGN KEY (area_id) REFERENCES Area(id) ON DELETE CASCADE,
    FOREIGN KEY (tipo_id) REFERENCES Tipo(id) ON DELETE CASCADE
);

CREATE TABLE PedidoDocumento (
    id SERIAL PRIMARY KEY,
    cliente_id INT NOT NULL,
    area_id INT NOT NULL,
    descricao TEXT NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    acessado_em TIMESTAMP NULL,
    FOREIGN KEY (cliente_id) REFERENCES Cliente(id) ON DELETE CASCADE,
    FOREIGN KEY (area_id) REFERENCES Area(id) ON DELETE CASCADE,
);

CREATE TABLE Log (
    id SERIAL PRIMARY KEY,
    usuario_id INT NOT NULL,
    acao VARCHAR(255) NOT NULL,
    descricao TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES Usuario(id) ON DELETE CASCADE
);

```
