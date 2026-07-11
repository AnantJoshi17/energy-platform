import mongoose from 'mongoose';

const URL = process.env.MONGO_URL;

if (!URL) {
  throw new Error("MONGO_URL is not defined in environment variables");
}

// Added '(global as any)' to prevent TypeScript errors in Next.js environment
let cache = (global as any).mongoose;

if (!cache) {
  cache = (global as any).mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cache.conn) {
    return cache.conn;
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(URL).then((conn) => {
      return conn;
    });
  }
  
  try {
    const conn = await cache.promise;
    console.log('Connected to MongoDB (Next.js)');
    return conn;
  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
    throw err;
  }
}

export default connectDB;