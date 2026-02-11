const mongoose = require('mongoose'); 
const options = {};


mongoose.connect('mongodb://localhost:27017/livraria', options)
    .then(() => console.log("Conectado ao MongoDB"))
    .catch((err) => console.error("Erro de conexão:", err));

module.exports = mongoose;