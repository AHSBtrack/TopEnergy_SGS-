const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.post('/api/simular', (req, res) => {
    const { area } = req.body;
    if (!area) return res.status(400).json({ error: 'Área obrigatória' });
    const potencia = (area * 0.15).toFixed(1);
    const geracao = (potencia * 1650 / 12).toFixed(0);
    const consumoMedio = 180;
    const tarifa = 0.75;
    const economia = Math.min(consumoMedio, geracao) * tarifa;
    const excedente = Math.max(0, geracao - consumoMedio);
    const rendaExtra = excedente * 0.70;
    res.json({
        potencia,
        geracao,
        economia: economia.toFixed(0),
        rendaExtra: rendaExtra.toFixed(0)
    });
});

app.listen(PORT, () => console.log(`App rodando na porta ${PORT}`));
