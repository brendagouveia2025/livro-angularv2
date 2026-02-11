// Definir a variável Livro, referenciando o modelo exportado por livro-schema
const Livro = require('./livro-schema');

// Função obterLivros: Arrow Function, assíncrona, retorna find() de Livro
const obterLivros = async () => {
    try {
        return await Livro.find();
    } catch (error) {
        console.error("Erro ao obter livros:", error);
    }
};

// Função incluir: Arrow Function, assíncrona, recebe livro (JSON) e usa create()
const incluir = async (livro) => {
    try {
        return await Livro.create(livro);
    } catch (error) {
        console.error("Erro ao incluir livro:", error);
    }
};

// Função excluir: Arrow Function, assíncrona, recebe codigo e usa deleteOne()
const excluir = async (codigo) => {
    try {
        return await Livro.deleteOne({ _id: codigo });
    } catch (error) {
        console.error("Erro ao excluir livro:", error);
    }
};

//Exportar as três funções definidas, com base no padrão de módulo
module.exports = {
    obterLivros,
    incluir,
    excluir
};