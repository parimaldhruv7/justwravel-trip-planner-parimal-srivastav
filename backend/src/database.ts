import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongod: MongoMemoryServer | null = null;

export async function connectToDatabase() {
  try {
    // Try to connect to local MongoDB first
    const mongoUrl = process.env.MONGODB_URL || 'mongodb://localhost:27017/trip-planner';
    
    console.log('Attempting to connect to MongoDB...');
    
    await mongoose.connect(mongoUrl, {
      serverSelectionTimeoutMS: 3000, // Quick timeout for local check
    });
    
    console.log('✅ Connected to local MongoDB successfully');
    return;
  } catch (error) {
    console.log('Local MongoDB not available, starting in-memory database...');
    
    try {
      // Start in-memory MongoDB
      mongod = await MongoMemoryServer.create({
        instance: {
          port: 27018, // Use different port to avoid conflicts
        },
      });
      
      const uri = mongod.getUri();
      await mongoose.connect(uri);
      
      console.log('✅ Connected to in-memory MongoDB successfully');
      console.log('📝 Note: Using temporary database - data will be lost on restart');
    } catch (memoryError) {
      console.error('❌ Failed to start in-memory database:', memoryError);
      throw memoryError;
    }
  }
}

export async function disconnectFromDatabase() {
  await mongoose.connection.close();
  if (mongod) {
    await mongod.stop();
  }
}