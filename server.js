const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Configura a pasta "public" para arquivos estáticos (CSS, Imagens)
app.use(express.static(path.join(__dirname, 'public')));

// Rota principal que entrega a página do evento
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});