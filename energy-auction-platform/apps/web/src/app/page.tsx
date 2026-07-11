import Link from "next/link";
import connectDB from "@/lib/mongodb";
import Auction from "@/models/Auction";

// Force Next.js to always fetch fresh data for this page (no caching)
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  await connectDB();
  
  // Fetch auctions that are either scheduled or currently open, sorting by start time
  const auctions = await Auction.find({
    status: { $in: ["SCHEDULED", "OPEN"] }
  }).sort({ startTime: 1 }).lean();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900">Energy Auctions</h1>
            <p className="text-gray-600 mt-1">Join live bidding or view upcoming slots.</p>
          </div>
          <div className="space-x-4 flex">
            <Link 
              href="/auction/book" 
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium transition-colors shadow-sm"
            >
              Book New Slot
            </Link>
            <Link 
              href="/signin" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors shadow-sm"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Auctions Grid */}
        {auctions.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">No active or upcoming auctions</h3>
            <p className="text-gray-500">Check back later or book a new slot if you are an energy producer.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {auctions.map((auction: any) => {
              const auctionId = auction._id.toString();
              const isOpen = auction.status === 'OPEN';
              
              return (
                <div key={auctionId} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col relative overflow-hidden">
                  
                  {/* Status Indicator */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-transparent to-transparent" />
                  <div className={`absolute top-0 left-0 w-full h-1 ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-yellow-400'}`} />

                  <div className="flex justify-between items-start mb-4 mt-2">
                    <h2 className="text-xl font-bold text-gray-800 line-clamp-1" title={auction.title}>
                      {auction.title}
                    </h2>
                    <span className={`px-2 py-1 text-xs font-bold rounded-full border ${
                      isOpen 
                        ? 'bg-green-50 text-green-700 border-green-200' 
                        : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                    }`}>
                      {isOpen ? 'LIVE NOW' : 'SCHEDULED'}
                    </span>
                  </div>
                  
                  <div className="space-y-3 mb-6 flex-grow bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-500">Base Price:</span>
                      <span className="text-sm font-bold text-gray-900">₹{auction.basePrice}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-500">Start Time:</span>
                      <span className="text-sm font-bold text-gray-900 text-right">
                        {new Date(auction.startTime).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                      </span>
                    </div>
                  </div>

                  <Link 
                    href={`/auction/${auctionId}`}
                    className={`w-full text-center font-bold py-3 px-4 rounded-lg transition-colors shadow-sm ${
                      isOpen 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                        : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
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
    </div>
  );
}