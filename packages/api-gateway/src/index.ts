import express from 'express';
import cors from 'cors';
import { createProxyMiddleware } from 'http-proxy-middleware';

const PORT = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(express.json());

app.use((req, _res, next) => {
  console.log(`[Gateway] ${req.method} ${req.path}`);
  next();
});

const SERVICES = {
  order: process.env.ORDER_SERVICE_URL || 'http://localhost:3001',
  logistics: process.env.LOGISTICS_SERVICE_URL || 'http://localhost:3002',
  factory: process.env.FACTORY_SERVICE_URL || 'http://localhost:3003',
  compensation: process.env.COMPENSATION_SERVICE_URL || 'http://localhost:3004',
  membership: process.env.MEMBERSHIP_SERVICE_URL || 'http://localhost:3005'
};

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'api-gateway',
    timestamp: new Date(),
    services: SERVICES
  });
});

app.use(
  '/api',
  (req, res, next) => {
    if (req.path.startsWith('/auth') || req.path.startsWith('/users') || req.path.startsWith('/membership') || req.path.startsWith('/stores') || req.path.startsWith('/admin')) {
      return createProxyMiddleware({
        target: SERVICES.membership,
        changeOrigin: true,
        pathRewrite: {
          '^/api': '/api'
        }
      })(req, res, next);
    }

    if (req.path.startsWith('/orders')) {
      return createProxyMiddleware({
        target: SERVICES.order,
        changeOrigin: true,
        pathRewrite: {
          '^/api': '/api'
        }
      })(req, res, next);
    }

    if (req.path.startsWith('/appointments') || req.path.startsWith('/riders')) {
      return createProxyMiddleware({
        target: SERVICES.logistics,
        changeOrigin: true,
        pathRewrite: {
          '^/api': '/api'
        }
      })(req, res, next);
    }

    if (req.path.startsWith('/factories')) {
      return createProxyMiddleware({
        target: SERVICES.factory,
        changeOrigin: true,
        pathRewrite: {
          '^/api': '/api'
        }
      })(req, res, next);
    }

    if (req.path.startsWith('/exceptions') || req.path.startsWith('/compensations') || req.path.startsWith('/price-adjustments')) {
      return createProxyMiddleware({
        target: SERVICES.compensation,
        changeOrigin: true,
        pathRewrite: {
          '^/api': '/api'
        }
      })(req, res, next);
    }

    if (req.path.startsWith('/prices')) {
      res.json({
        code: 0,
        message: 'success',
        data: null,
        timestamp: new Date()
      });
      return;
    }

    next();
  }
);

app.use('/api/orders', createProxyMiddleware({
  target: SERVICES.order,
  changeOrigin: true
}));

app.use('/api/appointments', createProxyMiddleware({
  target: SERVICES.logistics,
  changeOrigin: true
}));

app.use('/api/riders', createProxyMiddleware({
  target: SERVICES.logistics,
  changeOrigin: true
}));

app.use('/api/factories', createProxyMiddleware({
  target: SERVICES.factory,
  changeOrigin: true
}));

app.use('/api/exceptions', createProxyMiddleware({
  target: SERVICES.compensation,
  changeOrigin: true
}));

app.use('/api/compensations', createProxyMiddleware({
  target: SERVICES.compensation,
  changeOrigin: true
}));

app.use('/api/price-adjustments', createProxyMiddleware({
  target: SERVICES.compensation,
  changeOrigin: true
}));

app.use((_req, res) => {
  res.status(404).json({
    code: 404,
    message: 'Not Found',
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`[API Gateway] running on port ${PORT}`);
  console.log(`  -> Order Service: ${SERVICES.order}`);
  console.log(`  -> Logistics Service: ${SERVICES.logistics}`);
  console.log(`  -> Factory Service: ${SERVICES.factory}`);
  console.log(`  -> Compensation Service: ${SERVICES.compensation}`);
  console.log(`  -> Membership Service: ${SERVICES.membership}`);
});


