import dotenv from 'dotenv';

dotenv.config();

const mongodbUri = process.env.MONGODB_URI?.trim();
if (!mongodbUri) {
  throw new Error('MONGODB_URI is required');
}

const port = Number(process.env.PORT || 5000);
if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  throw new Error(`Invalid PORT: ${process.env.PORT}`);
}

export const env = {
  nodeEnv: process.env.NODE_ENV?.trim() || 'development',
  port,
  mongodbUri,
  frontendUrl: process.env.FRONTEND_URL?.trim() || 'http://localhost:3000',
};
