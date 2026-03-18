# Champions League API ⚽

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge\&logo=express\&logoColor=white)
![CORS](https://img.shields.io/badge/CORS-enabled-green?style=for-the-badge)
![TSX](https://img.shields.io/badge/TSX-runtime-blue?style=for-the-badge)

Uma API REST desenvolvida com **Node.js**, **Express** e **TypeScript** que fornece informações sobre **jogadores e clubes de futebol**, inspirada em dados da Champions League.

Este projeto demonstra uma **arquitetura em camadas (Controller → Service → Repository)**, padrão muito utilizado em aplicações backend profissionais.

---

# 🚀 Funcionalidades

* Listar todos os jogadores
* Buscar jogador por ID
* Criar um novo jogador
* Atualizar estatísticas de um jogador
* Remover um jogador
* Listar clubes de futebol
* Estrutura de API REST
* Arquitetura organizada em camadas

---

# 🛠️ Tecnologias utilizadas

* Node.js
* Express
* TypeScript
* CORS
* TSX
* TSUP

---

# 📂 Estrutura do Projeto

```bash
src
 ├── controllers
 │   ├── players-controller.ts
 │   └── clubs-controller.ts
 │
 ├── services
 │   ├── players-service.ts
 │   └── clubs-service.ts
 │
 ├── repositories
 │   ├── players-repository.ts
 │   └── clubs-repository.ts
 │
 ├── models
 │   ├── player-model.ts
 │   ├── club-model.ts
 │   ├── statistics-model.ts
 │   └── http-response-model.ts
 │
 ├── utils
 │   └── http-helper.ts
 │
 ├── data
 │   └── clubs.json
 │
 ├── routes.ts
 ├── app.ts
 └── server.ts
```

---

# ⚙️ Instalação

Clone o repositório:

```bash
git clone https://github.com/henriqueerds/Champions-League-Players-API.git
```

Entre na pasta do projeto:

```bash
cd champions-league-api
```

Instale as dependências:

```bash
npm install
```

---

# ▶️ Executando o Projeto

Rodar o servidor em modo de desenvolvimento:

```bash
npm run start:dev
```

Rodar com atualização automática:

```bash
npm run start:watch
```

Rodar versão compilada:

```bash
npm run start:dist
```

O servidor será executado em:

```
http://localhost:3333
```

---

# 📡 Rotas da API

Todas as rotas possuem o prefixo:

```
/api
```

Exemplo:

```
http://localhost:3333/api/players
```

---

# 👤 Jogadores

### Listar todos os jogadores

```
GET /api/players
```

### Buscar jogador por ID

```
GET /api/players/:id
```

### Criar um novo jogador

```
POST /api/players
```

### Atualizar estatísticas

```
PATCH /api/players/:id
```

### Remover jogador

```
DELETE /api/players/:id
```

---

# 🏟 Clubes

### Listar clubes

```
GET /api/clubs
```

---

# 🎯 Objetivo do Projeto

Este projeto foi desenvolvido para praticar:

* Desenvolvimento backend com **Node.js**
* Criação de **APIs REST**
* Uso de **TypeScript**
* Arquitetura em camadas
* Organização de código em projetos backend

---

# 📄 Licença

Projeto desenvolvido para fins educacionais e de portfólio.

---

![GitHub last commit](https://img.shields.io/github/last-commit/henriqueerds/Champions-League-Players-API?style=for-the-badge)
![GitHub repo size](https://img.shields.io/github/repo-size/henriqueerds/Champions-League-Players-API?style=for-the-badge)
![GitHub license](https://img.shields.io/github/license/henriqueerds/Champions-League-Players-API?style=for-the-badge)
