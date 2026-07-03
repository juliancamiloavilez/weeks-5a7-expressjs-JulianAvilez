import express from 'express';
import categoriaRouter from './routes/categoria.routes';
import maquinaRouter from './routes/maquina.routes';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';

export const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/v1/categorias', categoriaRouter);
app.use('/api/v1/maquinas', maquinaRouter);

app.use(notFound);
app.use(errorHandler);
