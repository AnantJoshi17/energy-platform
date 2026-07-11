import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import { Worker, Job } from 'bullmq';
import Redis from 'ioredis';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

import Auction from './src/models/Auction';
import Bid from './src/models/Bid'; 

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', { maxRetriesPerRequest: null });
const MONGO_URL = process.env.MONGO_URL!;

mongoose.connect(MONGO_URL).then(() => console.log('Socket Server Connected to MongoDB'));

// 1. WEBSOCKET LOGIC
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('join_auction', (auctionId: string) => {
    socket.join(auctionId);
    console.log(`User joined auction: ${auctionId}`);
    
    // Broadcast participant update when a user joins
    const roomSize = io.sockets.adapter.rooms.get(auctionId)?.size || 0;
    io.to(auctionId).emit('participant_update', { count: roomSize });
  });

  socket.on('place_bid', async (data: { auctionId: string, userId: string, bidAmount: number }) => {
    const { auctionId, userId, bidAmount } = data;
    const redisKey = `auction:${auctionId}:bids`;

    try {
      const auction = await Auction.findById(auctionId);
      
      if (!auction || auction.status === 'SCHEDULED') {
        return socket.emit('bid_error', { message: 'Auction has not started yet.' });
      }
      if (auction.status === 'CLOSED') {
        return socket.emit('bid_error', { message: 'Auction is closed.' });
      }

      const topBidData = await redis.zrevrange(redisKey, 0, 0, 'WITHSCORES');
      let currentHighest = topBidData.length > 0 ? parseFloat(topBidData[1]) : auction.basePrice;

      const minimumRequiredBid = currentHighest + 1;
      if (bidAmount < minimumRequiredBid) {
        return socket.emit('bid_error', { message: `Bid must be at least ₹${minimumRequiredBid}` });
      }

      await redis.zadd(redisKey, bidAmount, userId);
      io.to(auctionId).emit('new_highest_bid', {
        highestBid: bidAmount,
        nextMinimum: bidAmount + 1,
        userId: userId
      });

      Bid.create({ auctionId, userId, amount: bidAmount }).catch(err => console.error("Mongo Save Error", err));
    } catch (error) {
      console.error(error);
      socket.emit('bid_error', { message: 'Internal Server Error' });
    }
  });

  // Handle user leaving to update participant count
  socket.on('disconnecting', () => {
    socket.rooms.forEach((room) => {
      if (room !== socket.id) { 
        const roomSize = (io.sockets.adapter.rooms.get(room)?.size || 1) - 1;
        io.to(room).emit('participant_update', { count: roomSize });
      }
    });
  });

  socket.on('disconnect', () => console.log(`Client disconnected: ${socket.id}`));
});

// 2. BULLMQ WORKER
const auctionWorker = new Worker('auction-timer', async (job: Job) => {
  const { auctionId } = job.data;
  const redisKey = `auction:${auctionId}:bids`;

  if (job.name === 'open-auction') {
    console.log(`Opening auction slot ${auctionId}`);
    await Auction.findByIdAndUpdate(auctionId, { status: 'OPEN' });
    io.to(auctionId).emit('auction_started', { message: 'The auction is now live!' });
  } 
  
  else if (job.name === 'close-auction') {
    console.log(`Closing auction slot ${auctionId}`);

    const topBidData = await redis.zrevrange(redisKey, 0, 0, 'WITHSCORES');
    let finalWinnerId = null;
    let finalPrice = null;

    if (topBidData.length > 0) {
      finalWinnerId = topBidData[0];
      finalPrice = parseFloat(topBidData[1]);
    }

    await Auction.findByIdAndUpdate(auctionId, {
      status: 'CLOSED',
      winnerId: finalWinnerId,
      finalPrice: finalPrice
    });

    await redis.del(redisKey);
    io.to(auctionId).emit('auction_closed', { winnerId: finalWinnerId, finalPrice: finalPrice });
  }

}, { connection: redis as any });

const PORT = 3001;
httpServer.listen(PORT, () => console.log(`Socket/Worker Server running on http://localhost:${PORT}`));