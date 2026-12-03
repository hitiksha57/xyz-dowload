import mongoose from 'mongoose';
import { env } from './env';

export const connectDB = async (): Promise<void> => {
  await mongoose.connect(env.mongodbUri);
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
};

export const disconnectDB = async (): Promise<void> => {
  await mongoose.connection.close();
};

export const isDatabaseConnected = (): boolean => mongoose.connection.readyState === 1;
