"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookAuctionPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [startTime, setStartTime] = useState("");
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Get current local time for the HTML "min" attribute so users can't book in the past
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  const minDateTime = now.toISOString().slice(0, 16);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auction/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          basePrice: Number(basePrice),
          // For production, you should get the sellerId from next-auth session here
          sellerId: "producer_123", 
          startTime: new Date(startTime).toISOString(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to book slot");
      }

      // Redirect the user directly to the new auction room
      router.push(`/auction/${data.auction._id}`);
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-gray-900">
            Book an Auction Slot
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Schedule your energy auction in advance.
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            
            {/* Title Input */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Auction Title
              </label>
              <input
                id="title"
                name="title"
                type="text"
                required
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                placeholder="e.g., 500kWh Solar Batch"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Base Price Input */}
            <div>
              <label htmlFor="basePrice" className="block text-sm font-medium text-gray-700">
                Base Price (₹)
              </label>
              <input
                id="basePrice"
                name="basePrice"
                type="number"
                min="1"
                required
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                placeholder="Starting bid amount"
                value={basePrice}
                onChange={(e) => setBasePrice(e.target.value)}
              />
            </div>

            {/* Start Time Input */}
            <div>
              <label htmlFor="startTime" className="block text-sm font-medium text-gray-700">
                Start Time
              </label>
              <input
                id="startTime"
                name="startTime"
                type="datetime-local"
                min={minDateTime}
                required
                className="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">Auctions run exactly for 3 minutes.</p>
            </div>
          </div>

          {error && <div className="text-red-500 text-sm font-medium">{error}</div>}

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white ${
                isLoading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors`}
            >
              {isLoading ? "Booking Slot..." : "Book Auction Slot"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}