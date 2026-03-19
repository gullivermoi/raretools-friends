require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const friendsRoutes = require('./routes/friends');
const routesRoutes = require('./routes/routes');
const authMiddleware = require('./middleware/auth');

// Garantir que o banco está inicializado
require('./database');

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '2mb' }));

// Rotas públicas
app.use('/api/auth', authRoutes);

// Rotas protegidas
app.use('/api/friends', authMiddleware, friendsRoutes);
app.use('/api/routes', authMiddleware, routesRoutes);

// Health check
app.get('/api/health', (_, res) => res.json({ ok: true, service: 'raretools-friends' }));

// Erro 404
app.use((_, res) => res.status(404).json({ message: 'Rota não encontrada' }));

// Erro global
app.use((err, _req, res, _next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Erro interno do servidor' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`🚀 RareTools Friends Server rodando na porta ${PORT}`);
});
