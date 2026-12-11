const express = require('express');
const crypto = require('crypto');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const urls = {};

app.post('/encurtar', (req, res) => {
    const {urlOriginal} = req.body;

    if (!urlOriginal) {
        return res.status(400).json({ erro: "A URL original é obrigatória."});
    }

    const codigo = crypto.randomBytes(3).toString('hex');

    urls[codigo] = urlOriginal;

    const urlEncurtada = `${req.protocol}://${req.get('host')}/${codigo}`;
    res.json({urlOriginal, urlEncurtada});
});

app.get('/:codigo', (req, res) => {
    const { codigo } = req.params;
    const urlOriginal = urls[codigo];

    if (urlOriginal) {
        return res.redirect(urlOriginal);
    } else {
        return res.status(404).send('Link não encontrado')
    }
});

app.listen(3000, () => {
    console.log('Encurtador rodando em http://localhost:3000');
});