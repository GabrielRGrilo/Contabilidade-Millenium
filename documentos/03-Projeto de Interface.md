
# Projeto de Interface

<span style="color:red">Pré-requisitos: <a href="02-Especificação do Projeto.md"> Especificação do Projeto</a></span>

Visão geral da interação do usuário com as funcionalidades que fazem parte do sistema sociotécnico (protótipo de telas).



- Tela de login
  
Permite que o usuário acesse o sistema.

Campo de E-mail: Entrada do e-mail do usuário para identificação.

Campo de Senha: Entrada da senha com máscara de segurança.

Link "Primeiro Acesso? Clique aqui!" Redireciona para o cadastro ou ativação da conta.

Botão "LOG IN": Valida as credenciais e autentica o usuário.

![Projeto de Interface](img/tela1.png)



- Tela Redefiniçaõ de Senha

  Campo de E-mail: Permite inserir o e-mail para identificação do usuário.

Campo de Senha Atual: Entrada da senha atual para validação.

Campo de Nova Senha: Permite definir uma nova senha.

Botão "LOG IN": Salva a nova senha e autentica o usuário.

![Projeto de Interface](img/tela2.png)



- Tela Home Admin

  Menu Lateral: Contém ícones de navegação para acessar diferentes seções do sistema.

Cabeçalho: Exibe o título "Painel do Admin" com a identidade visual da empresa.

Botões de Acesso Rápido: Links para as seções de Documentos, Clientes e Solicitações.

Documentos → Redireciona para a tela onde o Admin pode visualizar os documentos enviados, selecionar um cliente específico, acessar todos os documentos e ainda adicionar um novo documento.
Clientes → Direciona para a área de gerenciamento de clientes, onde é possível cadastrar, editar e visualizar os clientes registrados no sistema.
Solicitações → Acessa a seção onde os clientes podem solicitar documentos específicos e o admin pode gerenciar essas solicitações.

Tabela de Solicitações Pendentes: Lista solicitações com informações sobre data, categoria, descrição, cliente e status.

![Projeto de Interface](img/tela3.png)



- Tela seleção de clientes

Essa tela é exibida quando o usuário clica na opção "Documentos" na Home. O objetivo é permitir que o admin selecione um cliente específico para visualizar os documentos enviados para ele ou veja todos os documentos cadastrados.

Elementos da Tela:
Título: "Selecionar Cliente"
Campo de Busca: Permite pesquisar um cliente pelo nome.
Tabela de Clientes: Exibe os seguintes dados:

Nome do Cliente 
CNPJ/CPF
E-mail
Telefone
Botões:

"CONFIRMAR" → Confirma a seleção do cliente e direciona para os documentos enviados para ele.

"VER TODOS" → Exibe a listagem completa de documentos, sem filtro por cliente.

  ![Projeto de Interface](img/tela4.png)



 - Tela Painel de documentos

   A tela é exibida quando o admin clica na sessão documentos na home, contendo os seguintes elementos:

   Filtros e Pesquisa:

Filtros para refinar a visualização dos documentos: Competência, Categoria, Tipo de Documento, e Status.

Campo de busca para localizar documentos específicos.

Botões “Limpar Filtro” e “Aplicar Filtros”.

Tabela de Documentos: Abaixo dos filtros, há uma tabela que lista os documentos enviados, com as seguintes colunas:

Cliente: Nome do cliente (Ex: Escritório XPTO).

Categoria: Classificação do documento (Ex: Fiscal, Pessoal).

Tipo de Guia: Tipo específico de documento (Ex: DAS, FGTS, Falta de pagamento).

Competência: Mês/ano de referência do documento.

Data de Envio: Data em que o documento foi enviado ao cliente.

Data de Download: Mostra se o cliente já baixou o documento e a data correspondente. Ex: “Baixado em 04/04/2024” ou “Pendente”.

Ações: Ícones para visualizar, editar ou excluir o documento.
  
 ![Projeto de Interface](img/tela5.png)



  - Tela seleção de cadastro de documento

    Tela: Cadastro de Documentos (Admin)

Selecionar Cliente

Dropdown com lista de clientes cad astrados.

Tipo de Documento

Dropdown com opções (ex: Folha de Pagamento, DARF, Balanço).

Categoria

Opções: Fiscal, Pessoal, Contábil, Outros.

Competência

Campo para mês/ano (ex: 03/2024).

Upload de Arquivos

Aceita múltiplos arquivos (PDF, XLSX, etc. – até 10MB).

Observações (Opcional)

Campo de texto para notas adicionais.

Botões:

Enviar: Valida e envia os documentos.

Cancelar: Limpa o formulário.


![Projeto de Interface](img/tela6.png)



- Tela Painel de clientes

  O objetivo desta interface é permitir o gerenciamento dos dados cadastrais dos clientes do escritório contábil, contendos os seguintes itens:

  Cabeçalho:

Nome do sistema: Painel de Clientes.

Indicação do usuário logado: Admin: Millenium Contabilidade.

Botão azul "+ Adicionar Novo Cliente", utilizado para cadastrar um novo cliente no sistema.

Campo de busca:

Localizado logo abaixo do cabeçalho, permite procurar clientes cadastrados pelo nome.

Tabela de Clientes: Abaixo da barra de busca, há uma tabela que exibe os dados dos clientes cadastrados com as seguintes colunas:

Nome do Cliente: Nome fantasia ou razão social (ex: Escritório XPTO).

CNPJ/CPF: Documento de identificação do cliente (CNPJ ou CPF).

E-mail: Endereço de e-mail de contato do cliente.

Telefone: Número de telefone para contato.

Data de Cadastro: Data em que o cliente foi adicionado ao sistema.

Ações: Ícones para:

Editar os dados do cliente.

Excluir o cliente do sistema.

![Projeto de Interface](img/tela7.png)



- Tela cadastro de novo cliente

O objetivo dessa interface é permitir o cadastro de novos clientes de forma rápida e organizada.
  
Título:

Em destaque no topo da janela, o título “Cadastrar Novo Cliente” informa claramente a finalidade da tela.

Campos de Formulário:

Nome/Razão Social: Campo para inserir o nome do cliente ou a razão social da empresa.

CNPJ/CPF: Campo para o documento de identificação do cliente (aceita tanto CNPJ quanto CPF).

E-mail: Campo para inserir o endereço de e-mail de contato do cliente.

Telefone: Campo para o número de telefone do cliente.

Botões:

Cancelar (branco): Fecha a janela sem salvar as informações.

Cadastrar (azul): Salva os dados inseridos e cadastra o novo cliente no sistema.

Botão de Fechar (X):

Localizado no canto superior direito da janela, permite fechar a modal sem realizar o cadastro.

![Projeto de Interface](img/tela9.png)



- Tela editar cliente

Seu objetivo é permitir a atualização dos dados cadastrais de um cliente de maneira simples e direta.

ampos de Formulário:

Os campos são pré-preenchidos com as informações atuais do cliente (não visíveis na imagem, mas esperados funcionalmente):

Nome/Razão Social

CNPJ/CPF

E-mail

Telefone

Botões:

Cancelar (branco): Fecha a janela sem salvar as alterações.

Salvar (azul): Grava as modificações feitas e atualiza o cadastro do cliente.

![Projeto de Interface](img/tela10.png)



- Tela painel de usuários

O objetivo dessa interface é permitir o gerenciamento dos usuários com acesso ao sistema, ou seja, pessoas autorizadas a fazer login para consultar documentos, clientes e outras funcionalidades.
Campo de busca:

Permite localizar usuários por nome, facilitando a navegação em listas extensas.

Indicador de status:

Informação lateral mostra os possíveis status dos usuários: “Ativo” e “Inativo”.

Tabela de Usuários: Lista os usuários cadastrados no sistema com as seguintes colunas:

Nome do Usuário: Nome vinculado ao cliente.

E-mail: E-mail utilizado para login e comunicação.

Telefone: Telefone de contato.

Ações: Ícones para:
Editar dados do usuário.
Excluir o usuário.

![Projeto de Interface](img/tela11.png)



- Tela editar usuários

  Seu objetivo é permitir a atualização dos dados do usuário que tem acesso ao sistema, como nome, e-mail e telefone.
Campos de Formulário:

Nome/Razão Social: Campo para atualizar o nome do usuário.

E-mail: Endereço de e-mail utilizado para login e notificações.

Telefone: Telefone de contato.

Função adicional:

Link “Redefinir senha”: Possibilita o envio de uma solicitação para redefinição da senha do usuário (ideal para quando ele esquecer ou quiser alterar o acesso).

Botões:

Cancelar (branco): Fecha a janela sem salvar alterações.

Cadastrar (azul): (Neste contexto, o botão parece estar reaproveitado — ideal seria “Salvar”) — Grava as alterações feitas no cadastro do usuário.

![Projeto de Interface](img/tela13.png)



- Tela solicitações recebidas

exibe uma visão geral de todos os pedidos de documentos feitos pelos clientes, organizados por categoria e status.
O usuário pode selecionar a categoria desejada para filtrar as solicitações:

Fiscal (azul)
Pessoal (rosa)
Contábil (verde)
Outros (turquesa)

Tabela de Solicitações:
Lista de todas as solicitações recebidas dos clientes, com as seguintes colunas:

Solicitado em: Data da solicitação.

Categoria: Tipo do documento solicitado (Fiscal, Pessoal, etc.).

Descrição: Resumo da solicitação feita pelo cliente.

Cliente: Nome do cliente que fez o pedido.

Status: Indica o estágio atual da solicitação, com cores que facilitam a visualização:

Entregue (verde)

Pendente (amarelo)

Aguardando (roxo)

![Projeto de Interface](img/tela14.png)



Tela solicitação recebida

Permite que o Admin visualize, atualize e atenda a solicitação, alterando seu status e enviando o documento correspondente.

Categoria Selecionada: Um botão azul com check indica que a solicitação se refere à categoria Fiscal.

Informações da Solicitação:

Cliente: Nome do cliente solicitante.

Solicitado em: Data da solicitação.

Categoria: Tipo da solicitação (ex: Fiscal, Pessoal, Contábil etc).

Campo de Descrição:

Um campo de texto para inserir ou visualizar a descrição da solicitação feita pelo cliente.

Atualização de Status:

Dois botões para alteração do status da solicitação:

Em atendimento

Entregue

Envio de Documento:

Botão azul "Enviar" para anexar e enviar o documento solicitado ao cliente.


![Projeto de Interface](img/tela15.png)



- Tela Home do usuário

Oferecer ao usuário acesso rápido às principais funcionalidades do sistema, como:

Visualização de solicitações realizadas

Envio de novas solicitações

Acesso a documentos enviados pela contabilidade
  
Botões de Ação (Menu Rápido):

Documentos (azul): Acesso a documentos recebidos.

Solicitar Documento (roxo): Abre formulário para envio de uma nova solicitação.

Minhas Solicitações (verde): Direciona para a listagem detalhada de todas as solicitações feitas.

Tabela – Minhas Solicitações:

Exibe um resumo das últimas solicitações feitas pelo usuário.

Colunas:

Solicitado em: Data da solicitação

Categoria: Tipo da solicitação (Fiscal, Pessoal, etc.)

Descrição: Informações inseridas pelo usuário

Cliente: Empresa vinculada ao usuário

Status: Indica o andamento da solicitação (ex: Entregue, Pendente, Atendendo)


![Projeto de Interface](img/tela16.png)


- Tela painel de documento (usuário)

Essa tela permite ao usuário acessar todos os documentos disponibilizados pela contabilidade, de forma organizada, com filtros dinâmicos e opção de download.

  Barra de Filtros Avançados:
Filtros em formato de dropdown (seletor), permitindo que o usuário refine a busca:

Competência (mês/ano do documento)

Tipo de Documento (ex: DAS, Folha, GPS etc.)

Categoria (Fiscal, Pessoal, Contábil, Outros)

Status (Pendente, Entregue etc.)

Botões adicionais:

Filtrar e Aplicar Filtro

Limpar Filtro

Campo de busca:

Search bar para localizar rapidamente pelo nome do documento

Tabela de Documentos:
Exibe os arquivos disponíveis com colunas:

Tipo de Documento (ícone de PDF + nome)

Categoria (ex: FISCAL, PESSOAL)

Competência (mês/ano de referência)

Status (Ex: Entregue, Pendente)

Disponibilizado em (data em que o documento foi liberado)

Ações (ícone de download)

![Projeto de Interface](img/tela17.png)


- Tela solicitar documento (usuário)
  
Esta tela é a Solicitação de Documento, onde o usuário escolhe a categoria do documento (Fiscal, Pessoal, Contábil ou Outros) e descreve sua necessidade antes de clicar em "Enviar Solicitação".

Seleção de Categoria
O usuário deve selecionar uma das quatro categorias disponíveis:

Fiscal (botão azul)
Pessoal (botão lilás)
Contábil (botão verde)
Outros (botão azul claro)

A seleção é visualmente destacada com um ícone de check e mudança de cor para indicar a escolha ativa.

Campo de Descrição da Solicitação
Área de texto livre onde o usuário descreve sua necessidade ou detalha qual documento está solicitando.

Exemplo de uso: “Preciso da guia de pagamento do DAS de fevereiro.”

Botões de Ação
Cancelar:
Permite descartar a solicitação e voltar à tela anterior sem enviar nada.

Enviar Solicitação:
Envia a solicitação para o painel administrativo, onde ficará registrada e poderá ser atendida posteriormente.

![Projeto de Interface](img/tela19.png)

- Tela minhas solicitações

Exibir ao usuário a lista de solicitações de documentos que ele já realizou, com os respectivos detalhes e status de andamento.

Filtros por Categoria
Na parte superior, o usuário pode filtrar visualmente as solicitações de acordo com o tipo:

Fiscal (azul)
Pessoal (lilás)
Contábil (verde)
Outros (azul claro)

O botão ativo é destacado com um check e uma borda de realce para melhor identificação.

- Tabela de Solicitações
A tabela lista todas as solicitações feitas pelo usuário, com as seguintes colunas:

Campo	Descrição
Solicitado em	Data em que a solicitação foi registrada no sistema.
Categoria	Tipo de documento solicitado (Fiscal, Pessoal, etc.).
Descrição	Um breve resumo do pedido feito pelo usuário.
Status	Situação atual da solicitação, com destaque em cores:
Entregue (verde)
Em atendimento (amarelo/laranja)
Botão "Solicitar Documento"
Fica visível no canto superior direito da tela.

Redireciona o usuário para a tela de solicitação de um novo documento.

![Projeto de Interface](img/tela20.png)


- Landing Page

Nosso projeto também conta com uma Landing page, onde ao clicar em login o usuário será redirecionado conforme suas credencias para o fluxo do admin ou usuário como vimos anteriormente, a seguir apresentamos o projeto de interface da landing page: 

![Projeto de Interface](img/landingpage.png)

Seções e Funcionalidades da Página
1. Cabeçalho (Header)
Contém a logomarca da Millenium.

Navegação clara com os menus:

Início
Sobre Nós
Serviços
Contato
Botão de Login para acesso ao sistema

2. Banner Principal
Mensagem de impacto destacando a especialização da contabilidade.

Subtítulo que reforça o atendimento personalizado.

Botão de CTA (Call to Action): “Entre em contato”.

3. Sobre Nós
Seção institucional com imagem e texto apresentando a empresa.

Destaque para o profissionalismo, qualidade do atendimento e foco no cliente.

4. Serviços Oferecidos
Apresentação visual dos principais serviços:

Abertura de empresa

Gestão trabalhista e folha

Imposto de renda

Assessoria para MEI e microempresas

Layout com ícones, texto explicativo e organização em cartões.

5. Benefícios
Seção que reforça as vantagens de contratar a Millenium, como segurança, eficiência e atendimento personalizado.

Inclui mais um botão de CTA para contato.

6. Fale Conosco
Formulário com campos de nome, e-mail e mensagem.

Incentivo direto para tirar dúvidas ou solicitar atendimento.

Imagem de fundo com pessoas em reunião, transmitindo proximidade e profissionalismo.

7. Rodapé (Footer)
Informações de contato:

Endereço

E-mail

Telefone

Links para redes sociais (Instagram, Facebook, LinkedIn)
