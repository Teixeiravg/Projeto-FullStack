const express = require("express");
const cors = require("cors");
const sequelize = require("./database/db");
const LivroController = require("./controllers/LivroControllers");

const app = express();

app.use(cors());
app.use(express.json());

sequelize.sync().then(() => {
    console.log("Banco conectado!");
});

// ROTAS
app.get("/livros", LivroController.buscarTodos);
app.get("/livros/:id", LivroController.buscarPorId);
app.post("/livros", LivroController.criar);
app.delete("/livros/:id", LivroController.deletar);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});