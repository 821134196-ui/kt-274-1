import express from 'express';
import cors from 'cors';
import factoryRoutes from './routes';
import { initSampleFactories } from './repository';

const PORT = process.env.PORT || 3003;
const app = express();

app.use(cors());
app.use(express.json());

initSampleFactories();

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'factory-service', timestamp: new Date() });
});

app.use('/api', factoryRoutes);

app.use((_req, res) => {
  res.status(404).json({
    code: 404,
    message: 'Not Found',
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`[Factory Service] running on port ${PORT}`);
});


