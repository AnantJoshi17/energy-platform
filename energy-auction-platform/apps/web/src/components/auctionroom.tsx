"use client";
import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:3001';

export default function AuctionRoom({ 
  auctionId, 
  basePrice, 
  initialStatus, 
  currentUserId,
  startTime,
  endTime
}: { 
  auctionId: string, 
  basePrice: number, 
  initialStatus: string, 
  currentUserId: string,
  startTime: string,
  endTime: string
}) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [status, setStatus] = useState(initialStatus); // SCHEDULED, OPEN, CLOSED
  const [highestBid, setHighestBid] = useState(basePrice);
  const [nextMinimum, setNextMinimum] = useState(basePrice + 1);
  const [bidInput, setBidInput] = useState<number>(basePrice + 1);
  const [winnerInfo, setWinnerInfo] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');
  
  // New States for Participants & Timer
  const [participants, setParticipants] = useState(1);
  const [timeLeft, setTimeLeft] = useState('');

  // WebSocket Connection Logic
  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    newSocket.emit('join_auction', auctionId);

    newSocket.on('participant_update', (data) => {
      setParticipants(data.count);
    });

    newSocket.on('auction_started', () => {
      setStatus('OPEN');
      setErrorMsg('');
    });

    newSocket.on('new_highest_bid', (data) => {
      setHighestBid(data.highestBid);
      setNextMinimum(data.nextMinimum);
      setBidInput(data.nextMinimum);
      setErrorMsg('');
    });

    newSocket.on('bid_error', (data) => setErrorMsg(data.message));

    newSocket.on('auction_closed', (data) => {
      setStatus('CLOSED');
      setWinnerInfo(data);
    });

    return () => { newSocket.disconnect(); };
  }, [auctionId]);

  // Countdown Timer Logic
  useEffect(() => {
    const timerInterval = setInterval(() => {
      const now = new Date().getTime();
      let targetTime = new Date(startTime).getTime();

      if (status === 'OPEN') {
        targetTime = new Date(endTime).getTime();
      } else if (status === 'CLOSED') {
        setTimeLeft('Auction Ended');
        clearInterval(timerInterval);
        return;
      }

      const distance = targetTime - now;

      if (distance < 0) {
        setTimeLeft('Processing...');
        return;
      }

      const minutes = Math.floor(distance / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      // Formatting to always show 2 digits (e.g., 09s instead of 9s)
      const formattedMins = minutes.toString().padStart(2, '0');
      const formattedSecs = seconds.toString().padStart(2, '0');
      
      setTimeLeft(`${formattedMins}:${formattedSecs}`);
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [status, startTime, endTime]);

  const handlePlaceBid = () => {
    if (!socket || status !== 'OPEN') return;
    socket.emit('place_bid', { auctionId, userId: currentUserId, bidAmount: bidInput });
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md border border-gray-200 mt-10 relative">
      
      {/* Live Participants Badge */}
      <div className="absolute top-4 right-4 flex items-center bg-gray-100 px-3 py-1 rounded-full border border-gray-200 shadow-sm">
        <span className="flex w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
        <span className="text-xs font-bold text-gray-700">{participants} Watching</span>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-gray-800 pr-24">Live Auction Room</h2>
      
      {/* Timer Display */}
      <div className="flex justify-center mb-6">
        <div className="bg-gray-800 text-white px-6 py-3 rounded-lg shadow-inner text-center">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
            {status === 'SCHEDULED' ? 'Starts In' : status === 'OPEN' ? 'Time Remaining' : 'Status'}
          </p>
          <p className="text-3xl font-mono font-bold tracking-widest">{timeLeft}</p>
        </div>
      </div>

      {status === 'SCHEDULED' && (
        <div className="bg-yellow-100 p-4 rounded-lg text-yellow-800 mb-4 border border-yellow-200">
          <h3 className="font-bold text-lg">Slot Booked!</h3>
          <p className="text-sm">Waiting for the time slot to begin. Bidding will open automatically when the timer reaches zero.</p>
        </div>
      )}

      {status === 'CLOSED' && (
        <div className="bg-green-100 p-4 rounded-lg text-green-800 mb-4 border border-green-200">
          <h3 className="font-bold text-lg">Auction Closed!</h3>
          <p>Winner ID: <span className="font-mono text-sm">{winnerInfo?.winnerId || 'No bids placed'}</span></p>
          <p>Winning Price: <span className="font-bold">₹{winnerInfo?.finalPrice || basePrice}</span></p>
        </div>
      )}

      <div className="mb-6 flex justify-between items-center border-b pb-4">
        <span className="text-gray-500 font-medium">Highest Bid:</span>
        <span className="text-4xl font-black text-blue-600">₹{highestBid}</span>
      </div>
      
      <div className="flex flex-col space-y-3">
        <label className="text-sm font-medium text-gray-700">Your Bid Amount</label>
        <input 
          type="number" 
          className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black disabled:bg-gray-100 disabled:text-gray-400"
          value={bidInput}
          min={nextMinimum}
          onChange={(e) => setBidInput(Number(e.target.value))}
          disabled={status !== 'OPEN'}
        />
        {errorMsg && <p className="text-red-500 text-sm font-medium">{errorMsg}</p>}
        <button 
          onClick={handlePlaceBid}
          disabled={status !== 'OPEN'}
          className={`font-bold py-3 px-4 rounded-lg transition-colors ${status === 'OPEN' ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer shadow-md' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        >
          {status === 'OPEN' ? `Place Bid (Min ₹${nextMinimum})` : 'Bidding Closed'}
        </button>
      </div>
    </div>
  );
}