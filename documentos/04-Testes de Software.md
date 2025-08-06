# Planos de Testes de Software

### Requisitos

- **RF-04**: Painel de Usuários (tela inicial)
- **RF-13**: Permitir Administrador listar empresas
- **RF-14**: Permitir Administrador cadastrar empresa
- **RF-15**: Permitir Administrador editar empresa
- **RF-16**: Permitir Administrador inativar empresa
- **RF-30**: Criar componente de tela base compartilhada
- **RF-06**: Permitir Cliente solicitar documentos
- **RF-08**: Permitir Cliente visualizar solicitações de documentos
- **RF-21**: Permitir Administrador fazer upload de documentos
- **RF-22**: Permitir Administrador editar documentos
- **RF-23**: Permitir Administrador filtrar documentos por qualquer dos seus atributos
- **RF-24**: Permitir Administrador ordenar documentos por qualquer dos seus atributos
- **RF-25**: Permitir Administrador visualizar solicitações de documentos
- **RF-26**: Permitir Administrador alterar status da solicitação de documentos
- **RF-01**: Permitir o envio de formulário de de contato por qualquer usuário
- **RF-02**: Permitir o contato por meio whattsapp
- **RF-32**: Enviar email pedindo para usuário criar uma nova senha
- **RF-31**: Permitir o usuário criar nova senha
- **RF-28**: Enviar mensagem avisando cadastro de documentos com vencimento
- **RF-35**: Inserir ordenação tabelas Admin (dashboard; clientes; solicitações) e User (dashboard; minhas solicitações)
- **RF-36**: Inserir filtro nas tabelas Admin (solicitações) e User (minhas solicitações)
- **RF-37**: Implementar layout da tela de logs de sistema
- **RF-39**: Padronizar altura das tabelas do sistema [User e Admin: Dashboard, Documentos e Minhas solicitações (User: panelClient)]



### Tipo de Teste

- **Sucesso**: Tem o objetivo de verificar se as funcionalidades funcionam corretamente.
- **Insucesso**: Tem o objetivo de verificar se o sistema trata erros de maneira correta.

### Cenário de Teste

#### 🚩 RF-04 - Painel de Usuários (tela inicial) - Tipo de usuário User

<table>
  <tr>
    <th colspan="2" width="1000">CT-001<br>Login com acesso de usuário do tipo User</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se um usuário ao fazer login é direcionado para a página do Dashboard de usuários, se não visualiza o ícone de Perfil no menu, se visualiza suas solicitações em formato de tabela e se ao clicar nos 3 botões disponíveis é redirecionado para a respectiva página.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Talita Fernandes Silva</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-04 - Painel de Usuários (tela inicial)</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir a aplicação.<br>
      2. Inserir e-mail e senha de um usuário do tipo user válido.<br>
      3. Clicar no botão "Entrar".
    </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>CPF:</strong> Usuário utilizado: admin1@gmail.com<br>
      - <strong>Senha:</strong> Tipo de usuário: user
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve redirecionar o usuário para o dashboard específico para usuários, permitindo que ele veja apenas os ícones de menu destinados à ele, que veja suas solicitações e consiga clicar nos 3 botões para direcionar para outras páginas.</td>
  </tr>
</table>

#### 🚩 RF-04 - Painel de Usuários (tela inicial) - Tipo de usuário Admin

<table>
  <tr>
    <th colspan="2" width="1000">CT-002<br>Login com acesso de usuário do tipo Admin</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se ao logar com tipo de usuário Admin, não é apresentado o dashboard específico para os usuários e se nenhum ícone do menu é inibido.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Talita Fernandes Silva</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-04 - Painel de Usuários (tela inicial) não ser exibido para o usuário do tipo admin</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir a aplicação.<br>
      2. Inserir e-mail e senha de um usuário do tipo admin válido.<br>
      3. Clicar no botão "Entrar".
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>CPF:</strong> Usuário utilizado: admin1@gmail.com<br>
      - <strong>Senha:</strong> Tipo de usuário: admin
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema não deve apresentar o dashboard de usuário e deve apresentar todos os ícones do menu.</td>
  </tr>
</table>

#### 🚩 RF-13, RF-14, RF-15 e RF-16 - Permitir Administrador listar, cadastrar, editar e inativar empresa

<table>
  <tr>
    <th colspan="2" width="1000">CT-003<br>Administrador conseguir listar, cadastrar, editar, ativar e inativar empresa</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o ao logar com tipo de usuário Admin, é possível listar, cadastrar, editar, ativar e inativar empresa.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Talita Fernandes Silva</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-13, RF-14, RF-15 e RF-16 - Permitir Administrador listar, cadastrar, editar e inativar empresa</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir endereço http://localhost:5173/client (enquanto a página de Dashboard do Admin não está pronta para redirecionar).<br>
      1.1.  Para administrador listar empresa: apenas abrir o endereço do item 1<br>
      1.2.  Para administrador cadastrar empresa: clicar no botão "Adicionar Novo Cliente", preencher os dados e clicar em "Cadastrar" <br>
      1.3.  Para administrador editar empresa: clicar no ícone de "Editar", modificar as informações necessárias e clicar em "Salvar" <br>
      1.4.  Para administrador inativar empresa: clicar no ícone de "Editar", clicar no botão "Inativar", confirmar inativação <br>
      1.5.  Para administrador ativar empresa: clicar no link "Clientes Inativos", localizar o cliente desejado, clicar no botão "Ativar", confirmar ativação
  </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - Preencher com dados fictícios os campos solicitados
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir Administrador listar, cadastrar, editar, inativar e ativar empresa.</td>
  </tr>
</table>

#### 🚩 RF-30 - Criar componente de tela base compartilhada

<table>
  <tr>
    <th colspan="2" width="1000">CT-004<br>Estrutura base das telas contendo menu lateral e área de conteúdo</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é exibido um menu lateral e uma área de conteúdo nas páginas.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Talita Fernandes Silva</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> RF-30 - Criar componente de tela base compartilhada</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir a aplicação.<br>
      2. Inserir e-mail e senha de um usuário válido.<br>
      3. Verificar se aparece um menu lateral à esquerda e uma área de conteúdo a direita".
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - NA
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar o componente composto pelo menu lateral e uma área de contéudo.</td>
  </tr>
</table>

#### 🚩 RF-06, RF-08 - Permitir Usuário solicitar e visualizar solicitação de documentos

<table>
  <tr>
    <th colspan="2" width="1000">CT-005<br>Usuário conseguir solicitar e visualizar suas solicitações de documentos</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se ao logar com tipo de usuário User, é possível solicitar e visualizar suas solicitações de documentos.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Marco de Pereira Binda</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> RF-06, RF-08 - Permitir Usuário solicitar e visualizar suas solicitações de documentos</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Clicar em "Solicitar Documento" no Painel do Usuário ou em Minhas Solicitações.<br>
      2. Selecionar a categoria do documento.<br>
      3. Descrever a solicitação no campo de texto.<br>
      4. Clicar no botão "Enviar solicitação".<br>
      5. Clicar no botão "Ok" da mensagem de sucesso.<br>
      6. Após ser redirecionado para Minhas Solicitações, visualizar a nova solictação no topo da tabela.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - Preencher com dados fictícios os campos solicitados
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir ao Usuário solicitar e visualizar suas solicitações de documentos.</td>
  </tr>
</table>

#### 🚩 RF-06 - Permitir Usuário solicitar documentos

<table>
  <tr>
    <th colspan="2" width="1000">CT-006<br>Usuário conseguir solicitar documentos</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se ao logar com tipo de usuário User, é possível solicitar documentos sem preencher todos os campos.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Marco de Pereira Binda</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> RF-06 - Permitir Usuário solicitar documentos</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Clicar em "Solicitar Documento" no Painel do Usuário ou em Minhas Solicitações.<br>
      2. Deixar de selecionar a categoria do documento ou de descrever a solicitação no campo de texto.<br>
      4. Clicar no botão "Enviar solicitação".
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - Preencher com dados fictícios os campos solicitados
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar mensagem de "Por favor, selecione uma categoria de documento." ou "Por favor, selecione uma categoria de documento.".</td>
  </tr>
</table>

#### 🚩 RF-25, RF-26 - Permitir Administrador visualizar solicitações de documentos e alterar status da solicitação de documentos

<table>
  <tr>
    <th colspan="2" width="1000">CT-007<br>Administrador visualizar solicitações de documentos e alterar status da solicitação de documentos</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se ao logar com tipo de usuário Admin, é possível visualizar solicitações de documentos e alterar status da solicitação de documentos.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Marco de Pereira Binda</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> RF-25, RF-26 - Permitir Administrador visualizar solicitações de documentos e alterar status da solicitação de documentos</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Clicar em "Solicitações" no Painel do Admin.<br>
      2. Para filtrar solicitações na página Solicitações Recebidas, basta clicar no botão da categoria respectiva, se necessário.<br>
      3. Clicar no botão de visualizar solicitação (ícone do olho).<br>
      4. Se o status for "Em atendimento" e a solicitação foi atendida, clicar no botão "Entregue".<br>
      5. Clicar no botão "Voltar" para retornar para Solicitações Recebidas.<br>
      6. Verificar que o status da solicitação aparece como "entregue em dd/mm/aaaa".
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - Preencher com dados fictícios os campos solicitados
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir ao Administrador visualizar solicitações de documentos e alterar status da solicitação de documentos.</td>
  </tr>
</table>

#### 🚩 RF-21, RF-22, RF-23 e RF-24 - Permitir Administrador Fazer upload e editar documentos enviados e, no painel de documentos permitir filtrar e ordenar os documentos pelos seus atributos

<table>
  <tr>
    <th colspan="2" width="1000">CT-008<br>Administrador fazer upload e editar documentos enviados e, no painel de documentos permitir filtrar e ordenar os documentos pelos seus atributos</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o usuário Admin consegue fazer o upload de documentos, após enviados verifica se o Admin consegue editar esse documento e no painel onde os documentos são exibidos verifica se o Admin consegue filtrar e ordenar a lista de documentos por seus atributos.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Douglas Ferreira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-21, RF-22, RF-23 e RF-24 - Permitir Administrador fazer upload e editar documentos enviados e, no painel de documentos permitir filtrar e ordenar os documentos pelos seus atributos</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir endereço http://localhost:5173/login Fazer login como administrador.<br>
      1.1.  Entrar no painel de documentos<br>
      1.2.  Clicar no botão Adicionar noovo documento <br>
      1.3.  Preencher o formulário de envio e adicionar os documentos <br>
      1.4.  Vefificar o documento na tabela e editá-lo <br>
      1.5.  Testar aplicação dos filtros
  </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - Preencher com dados fictícios os campos solicitados
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>Permitir Administrador fazer upload e editar documentos enviados e, no painel de documentos permitir filtrar e ordenar os documentos pelos seus atributos.</td>
  </tr>
</table>

#### 🚩 RF-01: Permitir o envio de formulário de de contato por qualquer usuário
<table>
  <tr>
    <th colspan="2" width="1000">CT-009<br>Formulário de contato - Envio de mensagem pelo site<</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o formulário de contato permite que o usuário preencha corretamente os campos "Nome", "Email" e "Mensagem", e consiga enviar a mensagem com sucesso através do botão "Enviar".</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Irene Couto</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-01: Permitir o envio de formulário de de contato por qualquer usuário</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Acessar o site na URL onde o formulário está disponível<br>
      1.1.  Preencher o campo "Nome"<br>
      1.2.  Preencher o campo "Email" <br>
      1.3.  Preencher o campo "Mensagem" <br>
      1.4.  Clicar no botão "Enviar" <br>
      1.5.  Verificar se a mensagem foi enviada com sucesso (mensagem de confirmação)
  </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - Nome: João da Silva<br>
      - Email: joao@email.com<br>
      - Mensagem: Gostaria de saber mais sobre os serviços oferecidos.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O formulário deve aceitar os dados preenchidos, permitir o envio da mensagem e apresentar uma confirmação de que o envio foi realizado com sucesso.</td>
  </tr>
</table>

#### 🚩 RF-02: Permitir contato por meio do whatsapp
<table>
  <tr>
    <th colspan="2" width="1000">CT-010<br>Contato via whatsapp pelo site <</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o botão ou link de contato via WhatsApp está funcionando corretamente no site, redirecionando o usuário para uma conversa com a equipe da empresa através do aplicativo WhatsApp ou versão web.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Irene Couto</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-02: Permitir contato por meio do whatsapp</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Acessar o site na URL onde o botão entre em contato e ícone whatsapp esta disponível<br>
      2. Localizar o botão ou ícone do WhatsApp<br>
      3. Clicar no botão/ícone de WhatsApp<br>
      4. Verificar se o navegador redireciona para a janela de conversa do WhatsApp com a Empresa responsável.
  </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
     - Número de WhatsApp da empresa
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O clique no botão de WhatsApp deve redirecionar corretamente para o aplicativo ou WhatsApp Web com a conversa iniciada com o número da empresa. O botão deve estar visível e funcional tanto em desktop quanto em dispositivos móveis.</td>
  </tr>
</table>

#### 🚩RF-32: Enviar email pedindo para usuário criar uma nova senha
<table>
  <tr>
    <th colspan="2" width="1000">CT-011<br>Enviar email pedindo para usuário criar uma nova senha<</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se após o cadastro de nome e email o sistema envia o email para cadastro de senha para o usuário.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel R. Grilo</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-32: Enviar email pedindo para usuário criar uma nova senha</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Acessar o site da contabilide Millenium<br>
      2. Localizar a parte de Cadastro e clicar nela<br>
      3. Inserir nome e email<br>
      4. Clicar em cadastrar e esperar a confirmação<br>
      5. Entrar no seu email para confirmar a entrega do email<br>
  </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
     - Nome e email do usuário.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O botão "cadastrar" deve disparar o email para a criação da senha do usuário.</td>
  </tr>
</table>

#### 🚩RF-31: Permitir o usuário criar nova senha
<table>
  <tr>
    <th colspan="2" width="1000">CT-012<br>Permitir o usuário criar nova senha<</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se após o recebimento do email o link para criar a senha funciona, além do processo de criar a senha e logar no sistema. </td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel R. Grilo</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-31: Permitir o usuário criar nova senha</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Após o cadastro do nome e email do usuário, entrar no email do usuário<br>
      2. Localizar o email e clicar no botão Criar Senha no corpo do email<br>
      3. Ao ser redirecionado, inserir a senha desejada e confirmá-la<br>
      4. O usuário verá um popup de confirmação, se estiver satisfeito com a senha, pressione ok<br>
      5. Usuário é redirecionado para tela de login, onde pode efetuar o login com a nova senha<br>
  </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
     - Senha do usuário.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>A senha deve ser cadastrada associada ao usuário o qual recebeu o email e ser funcional na tela de login.</td>
  </tr>
</table>

#### 🚩RF-28: Enviar mensagem avisando cadastro de documentos com vencimento
<table>
  <tr>
    <th colspan="2" width="1000">CT-013<br>Enviar mensagem avisando cadastro de documentos com vencimento</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se após a execução do processo de verificação dos documentos os usuários com documentos perto do vencimento recebem o email com a notificação de vencimento.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel R. Grilo</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-28: Enviar mensagem avisando cadastro de documentos com vencimento</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Por causa da natureza automatizada do processo, nenhum passo necessita ser tomado pelo usuário.<br>
     
  </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
     - Documentos no banco de dados.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>Os usuários com documentos perto do vencimento devem receber o email os notificando do vencimento próximo.</td>
  </tr>
</table>

#### 🚩 RF-35 - Ordenação de tabelas (Admin e User)

<table>
  <tr>
    <th colspan="2" width="1000">CT-014<br>Ordenar os valores das colunas</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se os valores das colunas são ordenados ao clicar na seta de ordenação.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Talita Fernandes Silva</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-35 - Inserir ordenação tabelas Admin (dashboard; clientes; solicitações) e User (dashboard; minhas solicitações)</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Logar no sistema como Admin ou User.<br>
      2. Em todas as tabelas apresentadas e disponíveis, de acordo com o perfil do usuário, verificar se possui seta de ordenação.<br>
      3. Ao clicar na seta, verificar se ela ordena de forma crecente e decrescente.
    </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - E-mail e senha de um usuário de perfil Admin ou User
    </td>                                        
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve ordenar de forma crescente e decrescente ao clicar na seta de ordenação de todas as tabelas disponíveis.</td>
  </tr>
</table>

#### 🚩 RF-36 - Filtro de tabelas (Admin e User)

<table>
  <tr>
    <th colspan="2" width="1000">CT-015<br>Filtrar valores das tabelas</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se os valores das tabelas [Admin (solicitações) e User (minhas solicitações)] estão sendo filtrados.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Talita Fernandes Silva</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-36 - Inserir filtro nas tabelas Admin (solicitações) e User (minhas solicitações)</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Logar no sistema como Admin ou User.<br>
      2. Nas tabelas Admin (solicitações) e User (minhas solicitações) disponíveis de acordo com o perfil do usuário, verificar se é possível filtrar os valores na tela.<br>
    </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - E-mail e senha de um usuário de perfil Admin ou User
    </td>                                        
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve filtrar os valores na tela das tabelas supra-citadas.</td>
  </tr>
</table>

#### 🚩 RF-37 - Implementar layout da tela de logs de sistema

<table>
  <tr>
    <th colspan="2" width="1000">CT-016<br>Layout da tela de logs de sistema</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o layout da tela de logs foi implementado.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Talita Fernandes Silva</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-37 - Implementar layout da tela de logs de sistema</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Logar no sistema como Admin<br>
      2. Na tela de logs, verificar se possui layout.<br>
    </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - E-mail e senha de um usuário de perfil Admin
    </td>                                        
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar um layout para a tela de logs do sistema</td>
  </tr>
</table>

#### 🚩 RF-39 - Padronizar altura das tabelas do sistema [User e Admin: Dashboard, Documentos e Minhas solicitações (User: panelClient)

<table>
  <tr>
    <th colspan="2" width="1000">CT-017<br>Padronizar altura das tabelas do sistema [User e Admin: Dashboard, Documentos e Minhas solicitações (User: panelClient)</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se as tabelas estão com altura fixa na tela.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Talita Fernandes Silva</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-39 - Padronizar altura das tabelas do sistema [User e Admin: Dashboard, Documentos e Minhas solicitações (User: panelClient)</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Logar no sistema como Admin ou User<br>
      2. Em todas as tabelas disponíveis, de acordo com o perfil do usuário, verificar se é possível ver todas as bordas da tabela.<br>
    </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - E-mail e senha de um usuário de perfil Admin
    </td>                                        
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar um layout padronizado para a altura das tabelas</td>
  </tr>
 </table>
  
#### 🚩 RF-17, RF-18, RF-19 e RF-20 - Permitir Administrador listar, cadastrar, editar e inativar usuarios

<table>
  <tr>
    <th colspan="2" width="1000">CT-018<br>Administrador conseguir listar, cadastrar, editar,
      inativar e ativar usuários de uma empresa</br></th>
  </tr>
  <tr>
    <td width="150">
      <strong>Descrição</strong>
    </td>
    <td>Este caso de teste verifica se ao logar com tipo de usuário Admin, é possível listar,
      cadastrar, editar, inativar e ativar usuários vinculados a uma empresa.</td>
  </tr>
  <tr>
    <td>
      <strong>Responsável Caso de Teste </strong>
    </td>
    <td width="430">Tiago Henrique Oliveira Souza</td>
  </tr>
  <tr>
    <td>
      <strong>Tipo do Teste</strong>
    </td>
    <td>Sucesso</td>
  </tr>
  <tr>
    <td>
      <strong>Requisitos associados</strong>
    </td>
    <td>RF-17, RF-18, RF-19 e RF-20 - Permitir Administrador listar, cadastrar, editar, inativar e ativar
      usuário para empresa</td>
  </tr>
  <tr>
    <td>
      <strong>Passos</strong>
    </td>
    <td> 1. Abrir endereço http://localhost:5173/user (ou caminho equivalente de usuários enquanto a
      página de Dashboard do Admin não está pronta para redirecionar).<br> 1.1. Para administrador
      listar usuários: apenas abrir a página do item 1, e verificar se a tabela exibe os usuários
      cadastrados para a empresa selecionada<br> 1.2. Para administrador cadastrar usuário: clicar
      no botão "Adicionar Novo Usuário", preencher os dados obrigatórios e clicar em "Cadastrar"<br>
      1.3. Para administrador editar usuário: clicar no ícone de "Editar", modificar as informações
      desejadas e clicar em "Salvar"<br> 1.4. Para administrador inativar usuário: clicar no ícone
      de "Editar", clicar no botão "Inativar", confirmar a ação de inativação
    </td>
  </tr>
  <tr>
    <td>
      <strong>Dados de teste</strong>
    </td>
    <td> - Preencher com dados fictícios os campos de nome, e-mail, telefone
    </td>
  </tr>
  <tr>
    <td>
      <strong>Critérios de êxito</strong>
    </td>
    <td>O sistema deve permitir ao Administrador listar, cadastrar, editar e inativar usuários de
      uma empresa com sucesso.</td>
  </tr>
</table>

#### 🚩 RF-18, RF-19 - Permitir Administrador cadastrar e editar

<table>
  <tr>
    <th colspan="2" width="1000">CT-019<br>Validação de campos obrigatórios e ações inválidas ao
      cadastrar ou editar usuário</br></th>
  </tr>
  <tr>
    <td>
      <strong>Descrição</strong>
    </td>
    <td>Este caso de teste verifica se o sistema trata corretamente erros ao tentar cadastrar ou
      editar um usuário com campos obrigatórios em branco ou dados inválidos.</td>
  </tr>
  <tr>
    <td>
      <strong>Responsável Caso de Teste </strong>
    </td>
    <td>Tiago Henrique Oliveira Souza</td>
  </tr>
  <tr>
    <td>
      <strong>Tipo do Teste</strong>
    </td>
    <td>Negativo</td>
  </tr>
  <tr>
    <td>
      <strong>Requisitos associados</strong>
    </td>
    <td>RF-18 e RF-19 - Cadastrar e editar usuário para empresa</td>
  </tr>
  <tr>
    <td>
      <strong>Passos</strong>
    </td>
    <td> 1. Tentar cadastrar um usuário sem preencher campos obrigatórios (ex: nome, e-mail)<br> 2.
      Tentar cadastrar um usuário com e-mail em formato inválido<br> 3. Tentar cadastrar um usuário
      com e-mail já existente<br> 4. Tentar editar um usuário removendo campos obrigatórios<br> 5.
      Tentar cadastrar usuário sem vincular a uma empresa (caso obrigatório)
    </td>
  </tr>
  <tr>
    <td>
      <strong>Dados de teste</strong>
    </td>
    <td> - E-mail inválido: "joao[arroba]email"<br> - E-mail já existente: usar e-mail de um usuário
      já cadastrado<br> - Campos em branco: não preencher nome ou e-mail
    </td>
  </tr>
  <tr>
    <td>
      <strong>Critérios de êxito</strong>
    </td>
    <td>O sistema deve impedir o cadastro/edição e exibir mensagens de erro claras ao usuário.</td>
  </tr>
</table>


## Parte 1 - Testes Unitários

<table>
  <tr>
    <th colspan="6" width="1000">CT-001<br>Login com acesso de usuário do tipo User</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar o dashboard de usuário e os ícones pertinentes (sem ícone de perfil).</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Talita Fernandes Silva </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">29/04/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está apresentando corretamente o dashboard de usuário e os ícones, além dos botões estarem redirecionamento para outras páginas.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/a6ed5523-9c8e-4c8e-ba5f-2f3212c8334c"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-002<br>Login com acesso de usuário do tipo Admin</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema não deve apresentar o dashboard de usuário e deve apresentar todos os ícones do menu.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Talita Fernandes Silva </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">29/04/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema não está apresentando o dashboard de usuário e apresenta todos ícones, conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/fa34738d-3dbe-4657-a0bc-5ce5fe73e9be"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-003<br>Administrador conseguir listar, cadastrar, editar, ativar e inativar empresa</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir o administrador listar, cadastrar, editar, ativar e inativar empresa.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Talita Fernandes Silva </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">30/04/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo corretamente o administrador listar, cadastrar, editar, ativar e inativar empresa.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/bd323cc2-8655-472b-b651-d184fc15f093"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-004<br>Estrutura base das telas contendo menu lateral e área de conteúdo</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar o componente contendo o menu na lateral esquerda e a área de conteúdo a direita.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Talita Fernandes Silva </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">30/04/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está apresentando corretamente o componente contendo o menu na lateral esquerda e a área de conteúdo a direita.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/2048ff80-af8f-44ba-a878-fa1b721709c7"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-005<br>Usuário conseguir solicitar e visualizar suas solicitações de documentos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir ao Usuário conseguir solicitar e visualizar suas solicitações de documentos.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Marco de Pereira Binda </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo corretamente ao Usuário conseguir solicitar e visualizar suas solicitações de documentos.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/62e50c5e-7df2-440f-912e-2737985e1b31"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-006<br>Usuário conseguir solicitar documentos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema não deve permitir ao Usuário conseguir solicitar documentos se a categoria ou a descrição da solicitação não estiverem preenchidos.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Marco de Pereira Binda </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema não está permitindo ao Usuário conseguir solicitar documentos se a categoria ou a descrição da solicitação não estiverem preenchidos.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/e5bcd83f-c18f-4c5f-b32f-95e7dc761970"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-007<br>Administrador visualizar solicitações de documentos e alterar status da solicitação de documentos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir ao Administrador visualizar solicitações de documentos e alterar status da solicitação de documentos.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Marco de Pereira Binda </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo corretamente ao Administrador visualizar solicitações de documentos e alterar status da solicitação de documentos.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/69668198-75f9-4d9e-886b-f3b483393236"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-008<br>Administrador fazer upload e editar documentos enviados e, no painel de documentos permitir filtrar e ordenar os documentos pelos seus atributos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir o administrador fazer upload e editar documentos enviados e, no painel de documentos permitir filtrar e ordenar os documentos pelos seus atributos.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Douglas Ferreira</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo corretamente o administrador fazer upload e editar documentos enviados e, no painel de documentos permitir filtrar e ordenar os documentos pelos seus atributos.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/7a887174-b5c6-472d-9369-d5db48b3e148"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-009<br>Formulário de Contato</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir que o usuário envie mensagens por meio do formulário de contato. Após o envio, uma mensagem de sucesso deverá ser exibida. No painel administrativo, o administrador poderá visualizar uma lista com os contatos recebidos, com a opção de expandir/excluir mensagens conforme necessário. </td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Irene Couto </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está apresentando corretamente a mensagem de sucesso as mensagens estão sendo devidamente recebidas e exibidas na tela administrativa de contatos, onde o administrador pode visualizar e excluir os registros </td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/ffff6827-8dcd-4599-87e1-0352c494adcb"/></td>
  </tr>

</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-010<br>Contato via WhatsApp pelo site</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema redirecionar o usuario para uma conversa via whatsapp com a empresa, clicando no botão entrar em contato</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Irene Couto </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está redirecionando corretamente o usuario para uma conversa com a empresa pelo whatsapp </td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
 <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/19d7bf0f-244a-497d-8447-321f756be233"/></td>
</tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-011<br>Enviar email pedindo para usuário criar uma nova senha</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Após o cadastro com nome e email o sistema deve enviar um email para o usuário com um link que permite a criação de sua senha</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Gabriel R. Grilo </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está enviando o email corretamente após o cadastro como evidenciado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
 <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/c561c416-25b7-4104-970d-56231a24436e"/></td>
</tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012<br>Permitir o usuário criar nova senha</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Após o envio do email de cadastro o usuário deve criar uma senha própria.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Gabriel R. Grilo </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">A senha nova está sendo cadastrada e o usuário é capaz de entrar no sistema.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
 <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/bbee8334-5648-4a2e-9a27-06308a4e1220"/></td>
</tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-013<br>Enviar mensagem avisando cadastro de documentos com vencimento</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Usuário tem que receber um email com 7 dias de antecedência avisando que seus documentos estão perto do vencimento</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Gabriel R. Grilo </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">Ao executar o comando no Insomnia o sistema busca por documentos perto do vencimento, os identifica e envia o email para cada um dos clientes identificados.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
 <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/d4a854c2-2355-425f-9ac6-4234badd2302"/></td>
</tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-014<br>Ordenar os valores das colunas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Ser possível ordenar de forma crescente e decrescente os valores das colunas das tabelas do sistema</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Talita Fernandes Silva</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">15/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">Ao executar o comando os valores foram ordenados como esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
 <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/1eb09376-5949-4ecd-b2bc-8351b66153e8"/></td>
</tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-015<br>Filtro de tabelas Admin (solicitações) e User (minhas solicitações)</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Ser possível filtrar os valores das tabelas Admin (solicitações) e User (minhas solicitações)</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Talita Fernandes Silva</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">15/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">Ao executar o comando os valores foram filtrados como esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidências</strong></td>
  </tr>
  <tr colspan="6">
     <td colspan="3" align="center"><video src="https://github.com/user-attachments/assets/ea6852fa-2f1d-4c10-a2c3-af2b0f20c7fd"/></td>
     <td colspan="3" align="center"><video src="https://github.com/user-attachments/assets/dcc01aa8-6e11-4308-8346-ee9783a3b14d"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-016<br>Layout da tela de logs de sistema</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Visualizar um layout para a tela de logs do sistema</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Talita Fernandes Silva</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">15/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">Ao carregar a tela de logs, o layout padraão foi apresentado</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidências</strong></td>
  </tr>
  <tr colspan="6">
     <td colspan="3" align="center"><img src="https://github.com/user-attachments/assets/63b67c01-1026-434e-8651-5ce9a99cc704" alt="image"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-017<br>Padronizar altura das tabelas do sistema [User e Admin: Dashboard, Documentos e Minhas solicitações (User: panelClient)]</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Visualizar todas as bordas das tabelas na tela do sistema, sem utilizar de barra de rolagem para tal</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Talita Fernandes Silva</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">15/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">As tabelas apresentaram altura adequada, conforme esperado</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
     <td colspan="3" align="left"><video src="https://github.com/user-attachments/assets/1d9ac7ba-5dab-4a82-a12d-7623c4773f39"/></td>
     <td colspan="3" align="right"><video src="https://github.com/user-attachments/assets/4fab751e-fb51-40be-91b7-25a3c35a61af"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-018<br>Administrador conseguir listar, cadastrar, editar, ativar e inativar usuário</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir o administrador listar, cadastrar, editar, ativar e inativar usuário.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Tiago Henrique Oliveira Souza</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo corretamente o administrador listar, cadastrar, editar, ativar e inativar empresa.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/c174294a-389f-45aa-b812-65a715991cc4"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/c014df9c-5cd0-4947-b4cd-9250c810e7b2"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/d2d8f22b-f4eb-4a88-9db6-2593325929d8"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/8838e1e9-b1a0-43bb-9748-e0c2e9e2ad97"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/7850946b-684b-4609-b523-26c7cb504a26"/></td>
  </tr>

</table>

## Parte 2 - Testes por pares

### Requisitos

- **RF-09**: Permitir Cliente filtrar documentos por qualquer dos seus atributos

<table>
  <tr>
    <th colspan="6" width="1000">CT-001<br>Permitir Cliente filtrar documentos por qualquer dos seus atributos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Cliente conseguir filtrar documentos por qualquer dos seus atributos.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Douglas Henrique M. Ferreira</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Talita Fernandes Silva</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">30/04/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo o cliente filtrar corretamente por qualquer atributo do documento.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/6723231a-0512-489b-b806-817381a71dcd"/></td>
  </tr>
</table>

- **RF-04**: Painel de Usuários (tela inicial)

<table>
  <tr>
    <th colspan="6" width="1000">CT-002<br>Painel de Usuários (tela inicial)</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">A dashboard do usuário tem que estar visível e funcional.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Talita Fernandes Silva</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Gabriel R. Grilo</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">Ao logar no sistema a dashboard do usuário está funcional.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/ebb3ab93-a904-4bea-ae34-2f70e30c9c3b"/></td>
  </tr>
</table>

- **RF-21**: Permitir Administrador fazer upload de documentos

<table>
  <tr>
    <th colspan="6" width="1000">CT-003<br>Permitir Administrador fazer upload de documentos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Administrador conseguir cadastrar um ou vários documentoss.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Douglas Henrique M. Ferreira</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Talita Fernandes Silva</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">27/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo o administrador cadastrar um ou vários documentos.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/635c3b94-61b2-4985-91bd-54592d8b660d"/></td>
  </tr>
</table>

- **RF-14/15/16**: Permitir administrador cadastrar, editar e inativar empresas

<table>
  <tr>
    <th colspan="6" width="1000">CT-004<br>Permitir administrador cadastrar, editar e inativar empresas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5"> Sistema permite admistrador cadastrar, editar e inativar empresas </td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Tiago Henrique Oliveira Souza </td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Irene Couto Ferraz</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">01/06/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo admistrador cadastrar, editar e inativar empresas</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><video src="https://github.com/user-attachments/assets/f6f5f6ca-92c0-4e4c-9fad-ddb678adc207"/></td>
  </tr>

</table>
