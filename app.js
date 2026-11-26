
// Nome: SEU NOME

import express from 'express';
import fornecedorRoutes from './routes/fornecedorRoute.js';

const app = express();

app.use(express.json());

app.use(fornecedorRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
