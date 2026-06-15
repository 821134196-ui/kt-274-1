import express from 'express';
import cors from 'cors';
import logisticsRoutes from './routes';

const PORT = process.env.PORT || 3002;
const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'logistics-service', timestamp: new Date() });
});

app.use('/api', logisticsRoutes);

app.use((_req, res) => {
  res.status(404).json({
    code: 404,
    message: 'Not Found',
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`[Logistics Service] running on port ${PORT}`);
});
