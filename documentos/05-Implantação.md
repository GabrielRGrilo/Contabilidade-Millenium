# Implantação do Software

•	Apresentar o planejamento da implantação: descrever tecnologias e processo de implantação.

•	Informar link da aplicação em ambiente de produção

•	Apresentar o planejamento de evolução da aplicação.

# Configuração da VPS

## 00. Links da aplicação em produção:

Site: https://millenium.vps-kinghost.net/

App Admin: https://admin.millenium.vps-kinghost.net/

App User: https://user.millenium.vps-kinghost.net/

## 01. Logar na VPS e atualizar o sistema

Logar na VPS via terminal:

```
ssh root@191.252.210.81
```

Atualizar o sistema:

```
sudo apt update && sudo apt upgrade -y
```

## 02. Instalar o Servidor HTTP (Nginx)

Instalar o nginx:

```
sudo apt install nginx -y
```

Iniciar e habilitar o serviço:

```
sudo systemctl start nginx
sudo systemctl enable nginx
```

Verificar se está rodando:

```
systemctl status nginx
```

## 03. Instalar o Node.js e gerenciador de pacotes npm

Instalar o Node:

```
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

Instalar o nvm (node version manager):

```
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.2/install.sh | bash
nvm install 20.19.0 # o grupo votou pelo uso da versão 20.19.0 por ser estável e ter suporte de longo prazo
nvm use 20.19.0
nvm ls
```

Verificar se está instalado:

```
node -v
npm -v
```

## 04. Instalar e configurar o banco de dados PostgreSQL

Instalar o PostgreSQL:

```
sudo apt install postgresql postgresql-contrib -y
```

Iniciar e habilitar o PostgreSQL

```
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

Acessar o PostgreSQL:

```
sudo -i -u postgres psql
```

Criar o banco de dados

```
CREATE DATABASE meu_banco;
CREATE USER meu_usuario WITH ENCRYPTED PASSWORD 'minha_senha';
GRANT ALL PRIVILEGES ON DATABASE meu_banco TO meu_usuario;
```

Sair do PostgreSQL:

```
\q
```

Para acessar o PostgreSQL remotamente, se necessário, editar o arquivo:

```
sudo nano /etc/postgresql/12/main/postgresql.conf
```

Alterar a linha:

```
listen_addresses = '*'
```

Editar o arquivo:

```
sudo nano /etc/postgresql/12/main/pg_hba.conf
```

Adicionar no final do arquivo:

```
host    all             all             0.0.0.0/0               md5
```

Reiniciar o PostgreSQL:

```
sudo systemctl restart postgresql
```

Listar os bancos de dados criados:

```
sudo -u postgres psql -c "\l"
```

## 05. Configurar o firewall (UFW)

Abrir apenas as portas necessárias:

```
sudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow 5432  # Se o PostgreSQL precisar ser acessado externamente
sudo ufw enable
sudo ufw status # mostra portas abertas
sudo ufw deny [PORT] # fecha portas
```

## 06. Build e deploy do frontend e do backend

Instalar o pm2 para gerenciar aplicações Node.js:

```
npm install -g pm2
```

Sincronizar conteúdo do diretório local (atualizado) com diretório no VPS:

```
cd [caminho]/pmv-ads-2025-1-e5-proj-empext-t2-millenium/codigo-fonte
rsync -av --progress --exclude=node_modules meu_app root@191.252.210.81:/var/www #substituir meu_app por cada uma dos diretórios do projeto: admin, user, site, shared, backend
```

Dar build e iniciar os apps React:

```
cd /var/www/admin
npm install
npm run build
pm2 serve dist 3001 --spa --name admin
sudo ufw allow 3001

cd /var/www/user
npm install
npm run build
pm2 serve dist 3002 --spa --name user
sudo ufw allow 3002
```

Iniciar o backend:

```
cd /var/www/backend
npm install
pm2 start server.js --name api-v1 --update-env
```

Salvar e iniciar pm2 no boot:

```
pm2 save
pm2 startup
```

Comandos adicionais do pm2:

```
pm2 list # listar todas as aplicações
pm2 status # listar todas as aplicações
pm2 stop admin # parar aplicação específica [admin, user, api-v1]
pm2 stop all # parar todas as aplicações
pm2 start admin # inicializar aplicação específica [admin, user, api-v1]
pm2 start all # inicializar todas as aplicações
pm2 restart admin # reinicializar aplicação específica [admin, user, api-v1]
pm2 restart all # reinicializar todas as aplicações
pm2 delete admin # excluir aplicação [admin, user, api-v1]
```

Para verificar de forma mais detalhada a aplicação pm2:

```
pm2 describe admin # atenção aos campos cwd (current working directory) e pm2_args (ou args) [admin, user, api-v1]
```

Se der erro no processo pm2 (pex. `admin` [admin, user, api-v1]):

```
pm2 list
pm2 stop admin
pm2 delete admin
cd /var/www/admin
pm2 serve dist 3001 --spa --name admin
pm2 start admin
pm2 save
sudo systemctl restart nginx
```

## 07. Instalar certificado HTTPS:

Instalar o certbot:

```
sudo apt update
sudo apt install certbot python3-certbot-nginx
```

Obter o certificado para os domínios:

```
sudo certbot --nginx -d admin.millenium.vps-kinghost.net -d user.millenium.vps-kinghost.net -d millenium.vps-kinghost.net
```

## 08. Configurar HTTPS no servidor HTTP

Configurar o Nginx:

```
sudo nano /etc/nginx/sites-available/webapps
```

Conteúdo do arquivo:

```
server {
    server_name admin.millenium.vps-kinghost.net;

    # Admin webapp React
    location / {
        proxy_pass http://localhost:3001/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/admin.millenium.vps-kinghost.net/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/admin.millenium.vps-kinghost.net/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot
}

server {
    server_name user.millenium.vps-kinghost.net;
    # User webapp React
    location / {
        proxy_pass http://localhost:3002/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/admin.millenium.vps-kinghost.net/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/admin.millenium.vps-kinghost.net/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot
}

server {
    server_name millenium.vps-kinghost.net;

    # Rota para o backend na porta 3000
    location /api/ {
        proxy_pass https://millenium.vps-kinghost.net;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Site estático
    location / {
        root /var/www/site;
        index index.html index.htm;
        try_files $uri $uri/ =404;
    }

    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/admin.millenium.vps-kinghost.net/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/admin.millenium.vps-kinghost.net/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot

}

server {
    if ($host = admin.millenium.vps-kinghost.net) {
        return 301 https://$host$request_uri;
    } # managed by Certbot

    listen 80;
    server_name admin.millenium.vps-kinghost.net;
    return 404; # managed by Certbot
}

server {
    if ($host = user.millenium.vps-kinghost.net) {
        return 301 https://$host$request_uri;
    } # managed by Certbot

    listen 80;
    server_name user.millenium.vps-kinghost.net;
    return 404; # managed by Certbot
}

server {
    if ($host = millenium.vps-kinghost.net) {
        return 301 https://$host$request_uri;
    } # managed by Certbot

    listen 80;
    server_name millenium.vps-kinghost.net;
    return 404; # managed by Certbot
}

```

Ativar configuração e reiniciar o Nginx:

```
sudo rm /etc/nginx/sites-enabled/webapps # excluir este arquivo, em caso de edição do `/etc/nginx/sites-available/webapps`
sudo ln -s /etc/nginx/sites-available/webapps /etc/nginx/sites-enabled/ # criar link simbólico
sudo nginx -t # testar o nginx
sudo systemctl restart nginx
```

## 09. Verificar se o servidor web está funcionando

Verificar se a api está funcionando (logado no VPS e remoto):

```
curl -I https://millenium.vps-kinghost.net/ # site
curl -I https://admin.millenium.vps-kinghost.net/
curl -I https://user.millenium.vps-kinghost.net/
```

## 10. Criação do arquivo swap

Criar o arquivo swap:

```
sudo fallocate -l 2G /swapfile # cria arquivo vazio
sudo chmod 600 /swapfile # define permissões
sudo mkswap /swapfile # formata o arquivo como swap
sudo swapon /swapfile # habilita o swap
```

Persistir o arquivo swap:

```
sudo nano /etc/fstab
```

Acionar a seguinte linha:

```
/swapfile none swap sw 0 0
```

Verificar se o swap está ativo:

```
swapon -s
```

ou

```
free -h
```

## 11. Monorepo Pipeline CI/CD com GitHhub Actions

Para configurar o pipeline CI/CD (integração contínua / entrega contínua) com GitHhub Actions, deve-se criar a pasta `.github/workflows` no diretório raiz do projeto.

Após, devem ser criados os arquivos abaixo (com seus respectivos conteúdos):

`admin-ci-cd.yml` (o arquivo `user-ci-cd.yml` é idêntico, devendo-se substituir `admin` por `user` no código abaixo):

```
name: Admin CI/CD

on:
  push:
    branches:
      - main
    paths:
      - 'codigo-fonte/admin/**'

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Navigate to backend directory
        run: cd codigo-fonte/admin

      - name: Install dependencies
        run: npm install

      - name: Run tests
        run: npm test

      - name: Deploy to VPN
        uses: appleboy/ssh-action@v0.1.10
        with:
          host: ${{ secrets.VPN_HOST }}
          username: ${{ secrets.VPN_USER }} # Ensure you have this secret set in GitHub
          key: ${{ secrets.VPN_KEY }} # Ensure you have this secret set in GitHub
          script: |
            cd /var/www/admin
            pm2 stop admin
            git pull origin main
            npm install
            npm run build
            pm2 start admin
            sudo systemctl restart nginx
```

`backend-ci-cd.yml` (o arquivo `shared-ci-cd.yml` é idêntico, devendo-se substituir `backend` por `shared` no código abaixo):

```
name: Backend CI/CD

on:
  push:
    branches:
      - main
    paths:
      - 'codigo-fonte/backend/**'

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Navigate to backend directory
        run: cd codigo-fonte/backend

      - name: Install dependencies
        run: npm install

      - name: Run tests
        run: npm test

      - name: Deploy to VPN
        uses: appleboy/ssh-action@v0.1.10
        with:
          host: ${{ secrets.VPN_HOST }}
          username: ${{ secrets.VPN_USER }} # Ensure you have this secret set in GitHub
          key: ${{ secrets.VPN_KEY }} # Ensure you have this secret set in GitHub
          script: |
            cd /var/www/backend
            pm2 stop api-v1
            git pull origin main
            npm install
            pm2 start api-v1
            sudo systemctl restart nginx
```

`site-ci-cd.yml`:

```name: Backend CI/CD

on:
  push:
    branches:
      - main
    paths:
      - 'codigo-fonte/backend/**'

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Navigate to backend directory
        run: cd codigo-fonte/backend

      - name: Install dependencies
        run: npm install

      - name: Run tests
        run: npm test

      - name: Deploy to VPN
        uses: appleboy/ssh-action@v0.1.10
        with:
          host: ${{ secrets.VPN_HOST }}
          username: ${{ secrets.VPN_USER }} # Ensure you have this secret set in GitHub
          key: ${{ secrets.VPN_KEY }} # Ensure you have this secret set in GitHub
          script: |
            cd /var/www/backend
            pm2 stop api-v1
            git pull origin main
            npm install
            pm2 start api-v1
            sudo systemctl restart nginx
```

Na VPS, devem ser criadas chaves públicas e privadas para acesso:

```
ssh-keygen -t rsa -b 4096 -N "" -f github_actions_rsa
```

Na aba `Settings` do projeto, no menu `Secrets and variables`, `Actions`, `Repository secrets`, clicar em `New repository secret`, o `Name` da chave deve ser `VPN_KEY`e o `Secret` o conteúdo da chave privada `github_actions_rsa`.

Na VPS, o conteúdo da chave pública `github_actions_rsa.pub` de ser inserido no arquivo `/root/.ssh/authorized_keys`.
