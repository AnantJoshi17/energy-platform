import Link from "next/link";
import connectDB from "@/lib/mongodb";
import Auction from "@/models/Auction";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import BidForm from "@/components/trading/BidForm";
import MockOrderBook from "@/components/trading/MockOrderBook";

export const dynamic = 'force-dynamic';

export default async function DashboardAuctionsFeedPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/");
  }

  await connectDB();
  
  // Fetch auctions that are either scheduled or currently open, sorting by start time
  const auctions = await Auction.find({
    status: { $in: ["SCHEDULED", "OPEN"] }
  }).sort({ startTime: 1 }).lean();

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Header Banner */}
      <div className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 sm:p-8 text-white shadow-md">
        <h1 className="text-3xl font-bold mb-2">Live Energy Auctions & Trading Desk</h1>
        <p className="text-blue-100 max-w-3xl text-sm sm:text-base">
          Participate in real-time energy bidding and execute direct trades. Book slots, enter waiting rooms, or place instant market orders below.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Side: Auctions Feed & Order Book (8 columns) */}
        <div className="xl:col-span-8 flex flex-col gap-6">
          
          {/* Active & Scheduled Auctions Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Active & Scheduled Auctions</h2>
            
            {auctions.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 p-12 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 text-center">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No active or upcoming auctions</h3>
                <p className="text-gray-500 dark:text-gray-400">Check back later or book a new slot if you are an energy producer.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {auctions.map((auction: any) => {
                  const auctionId = auction._id.toString();
                  const isOpen = auction.status === 'OPEN';
                  
                  return (
                    <div key={auctionId} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-850 p-6 flex flex-col relative overflow-hidden transition-shadow hover:shadow-md">
                      
                      {/* Status Indicator */}
                      <div className={`absolute top-0 left-0 w-full h-1.5 ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-yellow-400'}`} />

                      <div className="flex justify-between items-start mb-4 mt-2">
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white line-clamp-1" title={auction.title}>
                          {auction.title}
                        </h2>
                        <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full border ${
                          isOpen 
                            ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800/50' 
                            : 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/30 dark:text-yellow-400 dark:border-yellow-800/50'
                        }`}>
                          {isOpen ? 'LIVE NOW' : 'SCHEDULED'}
                        </span>
                      </div>
                      
                      <div className="space-y-3 mb-6 flex-grow bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg border border-gray-100 dark:border-gray-800/30">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Base Price:</span>
                          <span className="text-sm font-bold text-gray-900 dark:text-white">₹{auction.basePrice}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Start Time:</span>
                          <span className="text-sm font-bold text-gray-900 dark:text-white text-right">
                            {new Date(auction.startTime).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                          </span>
                        </div>
                      </div>

                      <Link 
                        href={`/dashboard/auction/${auctionId}`}
                        className={`w-full text-center font-bold py-3 px-4 rounded-lg transition-colors shadow-sm cursor-pointer ${
                          isOpen 
                            ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                            : 'bg-white dark:bg-gray-800 border border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10'
                        }`}
                      >
                        {isOpen ? 'Enter Live Auction' : 'View Waiting Room'}
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Resting Hidden Market Bids */}
          <div className="w-full">
            <MockOrderBook />
          </div>

        </div>

        {/* Right Side: Quick place order bidding form (4 columns) */}
        <div className="xl:col-span-4 flex flex-col">
          <BidForm isLocked={false} />
        </div>

      </div>
    </div>
  );
}
