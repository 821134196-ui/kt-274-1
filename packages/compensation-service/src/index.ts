import express from 'express';
import cors from 'cors';
import compensationRoutes from './routes';

const PORT = process.env.PORT || 3004;
const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'compensation-service', timestamp: new Date() });
});

app.use('/api', compensationRoutes);

app.use((_req, res) => {
  res.status(404).json({
    code: 404,
    message: 'Not Found',
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`[Compensation Service] running on port ${PORT}`);
});


