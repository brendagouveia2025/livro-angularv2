// Importar a conexão efetuada (o objeto banco)
const banco = require('./conexao');


const LivroSchema = new banco.Schema({
    titulo: { type: String, required: true },
    resumo: String,
    autores: [String],
    codEditora: Number
});

const Livro = banco.model('Livro', LivroSchema, 'livros');

module.exports = Livro;