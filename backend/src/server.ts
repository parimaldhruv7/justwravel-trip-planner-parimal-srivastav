import Fastify from 'fastify';
import cors from '@fastify/cors';
import tripsRoutes from './routes/trips';
import { connectToDatabase, disconnectFromDatabase } from './database';

const fastify = Fastify({
  logger: true
});

// Register CORS
fastify.register(cors, {
  origin: process.env.NODE_ENV === 'production' 
    ? ['http://localhost:3000'] // Add your production frontend URL here
    : true
});

// Register routes
fastify.register(tripsRoutes);

// Health check endpoint
fastify.get('/health', async (request, reply) => {
  const mongoose = await import('mongoose');
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
  return { 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    database: dbStatus
  };
});

const start = async () => {
  try {
    // Connect to database (local or in-memory)
    await connectToDatabase();
    
    // Start server
    const port = parseInt(process.env.PORT || '3001');
    const host = process.env.HOST || '0.0.0.0';
    
    await fastify.listen({ port, host });
    console.log(`🚀 Server listening on http://${host}:${port}`);
    console.log(`📊 Health check: http://${host}:${port}/health`);
  } catch (err) {
    console.error('❌ Failed to start server:');
    
    if (err instanceof Error) {
      if (err.message.includes('ECONNREFUSED')) {
        console.error('MongoDB connection refused. Please ensure MongoDB is running.');
        console.error('To start MongoDB locally, run: mongod');
      } else if (err.message.includes('serverSelectionTimeoutMS')) {
        console.error('MongoDB connection timeout. Check if MongoDB is accessible.');
      } else {
        console.error('Error details:', err.message);
      }
    }
    
    fastify.log.error(err);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('Received SIGINT, shutting down gracefully...');
  await disconnectFromDatabase();
  await fastify.close();
  process.exit(0);
});

start();