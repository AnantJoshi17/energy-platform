import mongoose from 'mongoose';

const URL = process.env.MONGO_URL;

if(!URL){
    throw new Error("MONGO_URL is not defined in environment variables");
}

let cache = global.mongoose;

if(!cache){
    cache = global.mongoose = { conn: null, promise: null };
}

const connectDB= async () =>{
    if(cache.conn){
            return cache.conn;
        }

        if(!cache.promise){
            cache.promise = mongoose.connect(URL).then((conn) => {
                return conn;
            });
        }
    try {
        const conn = await cache.promise;
        return conn;
    } catch (err){
        console.error("Error connecting to MongoDB:", err);
        throw err;
    }
}

export default connectDB;