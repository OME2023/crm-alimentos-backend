import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const app = express();

/* =====================
   MIDDLEWARES GLOBALES
===================== */
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300
  })
);

/* =====================
   ROUTES
===================== */
app.get('/api/sistema/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'crm-alimentos-backend',
    timestamp: new Date().toISOString()
  });
});

/* =====================
   404
===================== */
app.use((_req, res) => {
  res.status(404).json({
    error: 'Not Found'
  });
});

export default app;
