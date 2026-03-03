const express = require("express");
const app = express();
const PORT = 3000;

// Middleware simples
function meuLogger(req, res, next) {
  console.log("Uma requisição foi feita!");
  next();
}

app.use(meuLogger);

app.get("/", (req, res) => {
  res.send("Página inicial");
});

// Middleware de verificação
function verificarAcesso(req, res, next) {
  const autorizado = true;

  if (!autorizado) {
    return res.send("Acesso negado!");
  }

  next();
}

app.get("/area-restrita", verificarAcesso, (req, res) => {
  res.send("Bem-vindo à área restrita!");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});

// const express = require("express");
// const app = express();
// const PORT = 3000;

// Exemplo 1

app.get("/usuario/:id", (req, res) => {
  const id = req.params.id;

  res.send(`Você pediu o usuário ${id}`);
});

// Exemplo 2
app.get("/produto/:nome", (req, res) => {
  const nome = req.params.nome;

  res.send(`Produto selecionado: ${nome}`);
});

// app.listen(PORT, () => {
//   console.log(`Servidor rodando na porta http://localhost:${PORT}`);
// });

// Caso sobre tempo -------------------------

// Middleware simples
function logger(req, res, next) {
  console.log(`${req.method} - ${req.url}`);
  next(); // passa para a próxima etapa
}

app.use(logger);
