# 🎙️ Podcast Manager

Uma API simples para gerenciamento de episódios de podcasts em vídeo, permitindo listar episódios disponíveis e filtrar episódios pelo nome do podcast.

---

# 📌 Descrição

O Podcast Manager foi desenvolvido utilizando TypeScript e o módulo nativo `http` do Node.js.

A aplicação possui duas funcionalidades principais:

- Listar episódios disponíveis
- Filtrar episódios pelo nome do podcast

---

# 🚀 Funcionalidades

## 📂 Listar episódios

A API retorna uma lista com os episódios cadastrados.

## 🔎 Filtrar episódios por nome do podcast

É possível buscar episódios específicos enviando o nome do podcast como parâmetro na requisição.

---

# 🛠️ Tecnologias Utilizadas

- **[Node.js](https://nodejs.org/) :** Ambiente de execução JavaScript utilizado para executar a aplicação no servidor.

- **[TypeScript](https://www.typescriptlang.org/) :** Superset do JavaScript que adiciona tipagem estática, melhorando a organização, manutenção e escalabilidade do código.

- **[tsx](https://github.com/privatenumber/tsx) :** Ferramenta utilizada para executar arquivos TypeScript diretamente no Node.js de forma rápida e simples.

- **[tsup](https://tsup.egoist.dev/) :** Bundler utilizado para gerar a versão de produção da aplicação.

- **[@types/node](https://www.npmjs.com/package/@types/node) :** Pacote de tipagens do Node.js para TypeScript, permitindo autocomplete e validações durante o desenvolvimento.

---

# ⚙️ Como executar o projeto

## 1️⃣ Clone o repositório

```bash
git clone git@github.com:netoMendes21/nodejs-ts-webAPI-without-framework-DIO.git
```

## 2️⃣ Instale as dependências

```bash
npm install
```

## 3️⃣ Instale as dependências

```bash
npm run start:dev
```

---

# 📡 Endpoints

## 🔹 Listar episódios

```http
GET /api/list
```

### ✅ Exemplo de resposta

```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=pQSuQmUfS30",
    "categories": ["saúde", "esporte", "bodybuilder"]
  },
  {
    "podcastName": "flow",
    "episode": "RUBENS BARRICHELLO - Flow #339",
    "videoId": "4KDGTdiOV4I",
    "cover": "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=4KDGTdiOV4I",
    "categories": ["esporte", "corrida"]
  }
]
```

---

## 🔹 Filtrar episódios por podcast

```http
GET api/episode?p=flow
```

---

# 💻 Trecho principal da aplicação

```ts
import * as http from "http";

import {
  getFilterEpisodes,
  getListEpisodes,
} from "./controllers/podcasts-controller";

import { Routes } from "./routes/routes";
import { HttpMethods } from "./utils/http-methods";

export const app = async (
  req: http.IncomingMessage,
  res: http.ServerResponse,
) => {
  const baseUrl = req.url?.split("?")[0];

  if (req.method === HttpMethods.GET && baseUrl === Routes.LIST) {
    await getListEpisodes(req, res);
  }

  if (req.method === HttpMethods.GET && baseUrl === Routes.EPISODE) {
    await getFilterEpisodes(req, res);
  }
};
```

---

# 📖 Conceitos aplicados

- API REST
- Rotas
- Controllers
- TypeScript
- Node.js
- Manipulação de requisições HTTP

---

# 🎯 Objetivo do projeto

Este projeto foi desenvolvido com foco em aprendizado de backend utilizando TypeScript e Node.js sem frameworks externos.

---

# 👨‍💻 Autor

Desenvolvido por Neto Mendes (acompanhando a aula do <b>Felipe Aguiar Instrutor da <span style="color:blue;">DIO<span>
🚀
