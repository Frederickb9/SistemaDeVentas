import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Servidor de la Funeraria Corriendo');
});

app.listen(PORT, () => {
    console.log(`[Backend] Servidor listo en http://localhost:${PORT}`)
})