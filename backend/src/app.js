const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Route de test
app.get('/api/test', (req, res) => {
    res.json({ message: "L'API TaskFlow fonctionne ! 🚀" });
});

// Gestionnaire d'erreurs global
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Une erreur interne est survenue." });
});

module.exports = app;