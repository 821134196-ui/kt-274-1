import express from 'express';
import cors from 'cors';
import membershipRoutes from './routes';
import { initSampleData } from './repository';

const PORT = process.env.PORT || 3005;
const app = express();

app.use(cors());
app.use(express.json());

initSampleData();

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'membership-service', timestamp: new Date() });
});

app.use('/api', membershipRoutes);

app.use((_req, res) => {
  res.status(404).json({
    code: 404,
    message: 'Not Found',
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`[Membership Service] running on port ${PORT}`);
});


