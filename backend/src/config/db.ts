import dns from 'dns';
import mongoose from 'mongoose';
import { env } from './env';

/**
 * Some Windows / corporate DNS resolvers refuse Node's querySrv for mongodb+srv.
 * Prefer public resolvers so Atlas SRV lookup succeeds.
 */
const ensureSrvDns = (): void => {
  try {
    const current = dns.getServers();
    const preferred = ['8.8.8.8', '1.1.1.1', ...current.filter((s) => s !== '8.8.8.8' && s !== '1.1.1.1')];
    dns.setServers(preferred);
  } catch {
    // ignore — connection will surface a clearer error if DNS still fails
  }
};

/**
 * Connects to MongoDB Atlas (or any MongoDB) using MONGODB_URI.
 * Reusable single connection for the entire app.
 */
export const connectDB = async (): Promise<void> => {
  const uri = env.mongodbUri;

  if (!uri) {
    throw new Error(
      'MONGODB_URI is not defined. Set it in backend/.env to your MongoDB Atlas connection string.'
    );
  }

  if (isPlaceholderUri(uri)) {
    throw new Error(
      'MONGODB_URI still has placeholder credentials. Replace username/password/cluster in backend/.env with your MongoDB Atlas connection string.'
    );
  }

  if (uri.startsWith('mongodb+srv://')) {
    ensureSrvDns();
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 20000,
    });

    console.log('MongoDB Connected');
    console.log(`Host: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);

    mongoose.connection.on('error', (err) => {
      console.error('MongoDB runtime error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected');
    });
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};

const isPlaceholderUri = (uri: string): boolean => {
  const lower = uri.toLowerCase();
  return (
    lower.includes('username:password') ||
    lower.includes('<password>') ||
    lower.includes('<username>') ||
    lower.includes('<db_password>') ||
    lower.includes('yourpassword') ||
    lower.includes('your_password') ||
    lower.includes('changeme')
  );
};

export const disconnectDB = async (): Promise<void> => {
  await mongoose.connection.close();
};
