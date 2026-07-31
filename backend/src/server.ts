import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db';
import { env } from './config/env';
import authRoutes from './routes/authRoutes';
import visualizationRoutes from './routes/visualizationRoutes';
import { notFound, errorHandler } from './middleware/errorHandler';

const app = express();

const allowedOrigins = Array.from(
  new Set(
    [env.clientUrl, process.env.CLIENT_URL]
      .filter(Boolean)
      .flatMap((url) => {
        const value = String(url);
        // Allow common local Vite ports when CLIENT_URL points at either
        if (value.includes('localhost') || value.includes('127.0.0.1')) {
          return [
            value,
            'http://localhost:5173',
            'http://localhost:5174',
            'http://127.0.0.1:5173',
            'http://127.0.0.1:5174',
          ];
        }
        return [value];
      })
  )
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || env.nodeEnv !== 'production') {
        callback(null, true);
        return;
      }
      callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'VisualDSA API is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/visualizations', visualizationRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  app.listen(env.port, () => {
    console.log('Server Running');
    console.log(`Port: ${env.port}`);
    console.log(`Environment: ${env.nodeEnv}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

export default app;
