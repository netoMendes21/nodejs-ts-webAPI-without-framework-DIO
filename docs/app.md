# Podcast Manager

### Descrição

Um app ao estilo netflix, aonde possa centralizar diferentes episódios podcasts separando por categoria

### Domínio

podcast em vídeo

### Features

- Listar os episódios podcasts em sessões de categorias
  - [saúde, fitness,mentalidade, humor]
- Filtrar episódios por nome de podcasts

## Como

### Features:

- Listar os episódios pdocasts em sessões de categorias

### Como vou implementar:

GET: retorna lista de episódios


response:
```js
[
  {
    podcastName: "flow";
    episode: "CBUM - Flow #319";
    videoId: "pQSuQmUfS30"
    cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg";
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30";
    categories: ["saúde", "esporte", "bodybuilder"];
  },
  {
    podcastName: "flow";
    episode: "RUBENS BARRICHELLO - Flow #339";
    videoId: "4KDGTdiOV4I"
    cover: "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg";
    link: "https://www.youtube.com/watch?v=4KDGTdiOV4I";
    categories: ["esporte, corrida"];
  }
]
```

GET: retorna lista de episódios baseado em um parâmetro enviado pelo cliente do nome do Podcast
