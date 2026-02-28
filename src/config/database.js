import mongoose from 'mongoose';
import { config } from './config.js';

export const connectDB = async () => {
    try {
        await mongoose.connect(config.mongodb.uri)
        console.log('MongoDB connected Successfully')
    } catch (error) {
        console.log('MongoDB connection failed: ', error.message);
        process.exit(1);
    }
}

export const disconnectDB = async () => {
    await mongoose.connection.close();
}