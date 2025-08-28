const express = require('express');
const app = express();
const porta = 4444;


app.listen(porta, () => {
    console.log(`Servidor escutando projeto de produtos na porta ${porta}`);
})