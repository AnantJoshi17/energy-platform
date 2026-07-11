import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Auction from '@/models/Auction';
import { auctionQueue } from '@/lib/redis';

export async function POST(req: Request) {
  try {
    await connectDB();
    const { title, basePrice, sellerId, startTime } = await req.json();

    if (!title || basePrice === undefined || !sellerId || !startTime) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const start = new Date(startTime);
    if (start.getTime() <= Date.now()) {
      return NextResponse.json({ error: 'Start time must be in the future' }, { status: 400 });
    }

    // Auction runs for exactly 3 minutes now
    const durationMs = 3 * 60 * 1000;
    const end = new Date(start.getTime() + durationMs);

    const auction = await Auction.create({
      title,
      basePrice,
      sellerId,
      startTime: start,
      endTime: end,
      status: 'SCHEDULED'
    });

    const timeUntilStart = start.getTime() - Date.now();
    const timeUntilEnd = end.getTime() - Date.now();

    // Schedule job to OPEN the auction
    await auctionQueue.add(
      'open-auction',
      { auctionId: auction._id.toString() },
      { delay: timeUntilStart }
    );

    // Schedule job to CLOSE the auction
    await auctionQueue.add(
      'close-auction',
      { auctionId: auction._id.toString() },
      { delay: timeUntilEnd }
    );

    return NextResponse.json({ success: true, auction }, { status: 201 });
  } catch (error) {
    console.error('Failed to book auction slot:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}