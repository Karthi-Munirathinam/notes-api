import express from 'express';
import { config } from './config/config.js';
import { connectDB, disconnectDB } from './config/database.js';

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on PORT: ${PORT}`);
    })
}

// app
const app = express();

// PORT
const PORT = config.port;

// Middleware -> JSON request body -> parse
app.use(express.json());

// Health check endpoint -> req, res
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString()
    });
});

startServer();

// graceful shutdown -> ctrl + c, pm2 , docker
process.on('SIGINT',async () => {
    console.log('Shutting down gracefully...');
    await disconnectDB();
    process.exit(0);
})

