const express = require('express');
require('dotenv').config();

const orchestratorRoutes = require('./routes/orchestratorRoutes');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

app.use('/', orchestratorRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
    console.log(`[ORCHESTRATOR] Servidor escuchando en puerto ${PORT}`);
    console.log(`[ORCHESTRATOR] Modo: ${process.env.NODE_ENV || 'development'}`);
});