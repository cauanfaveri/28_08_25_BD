const express = require('express');
const app = express();
const porta = 8000;


app.listen(porta, () => {
    console.log(`Servidor escutando projeto de produtos na porta ${porta}`);
})