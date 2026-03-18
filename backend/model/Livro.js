const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

const Livro = sequelize.define("Livro", {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    autor: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.TEXT
    },
    imagem: {
        type: DataTypes.STRING
    },
    valor: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
});

module.exports = Livro;