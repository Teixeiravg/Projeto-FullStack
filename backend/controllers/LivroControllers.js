const Livro = require("../model/Livro");

module.exports = {

    async buscarTodos(req, res) {
        const livros = await Livro.findAll();
        res.json(livros);
    },

    async buscarPorId(req, res) {
        const { id } = req.params;
        const livro = await Livro.findByPk(id);
        res.json(livro);
    },

    async criar(req, res) {
        const livro = await Livro.create(req.body);
        res.json({ mensagem: "Livro criado!", livro });
    },

    async deletar(req, res) {
        const { id } = req.params;
        await Livro.destroy({ where: { id } });
        res.json({ mensagem: "Livro deletado!" });
    }
};