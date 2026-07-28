"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface BidFormProps {
  isLocked?: boolean;
  onSubmit?: (data: { quantity: number; price: number; orderType: "BUY" | "SELL" }) => void;
}

export default function BidForm({ isLocked = false, onSubmit }: BidFormProps) {
  const router = useRouter();
  
  // Order Type toggle: BUY, SELL, or AUCTION
  const [orderType, setOrderType] = useState<"BUY" | "SELL" | "AUCTION">("BUY");

  // Direct Trading Inputs
  const [quantity, setQuantity] = useState<string>("");
  const [price, setPrice] = useState<string>("");

  // Auction Booking Inputs
  const [auctionTitle, setAuctionTitle] = useState("");
  const [auctionBasePrice, setAuctionBasePrice] = useState("");
  const [auctionStartTime, setAuctionStartTime] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Get current local time for the HTML "min" attribute so users can't book in the past
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  const minDateTime = now.toISOString().slice(0, 16);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked && orderType !== "AUCTION") return;

    setIsLoading(true);
    setError("");

    try {
      if (orderType === "AUCTION") {
        // 1. Submit the new Auction Slot booking to the DB
        const res = await fetch("/api/auction/book", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: auctionTitle,
            basePrice: Number(auctionBasePrice),
            sellerId: "producer_123", 
            startTime: new Date(auctionStartTime).toISOString(),
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to book slot");
        }

        // 2. Redirect straight to the newly scheduled auction waiting room!
        router.push(`/dashboard/auction/${data.auction._id}`);
      } else {
        // Direct trade order submission logic
        if (onSubmit && quantity && price) {
          onSubmit({
            quantity: Number(quantity),
            price: Number(price),
            orderType,
          });
        }
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full p-6 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
        Place an Order
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Order Type Toggle */}
        <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setOrderType("BUY");
              setError("");
            }}
            disabled={isLocked && isLoading}
            className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              orderType === "BUY"
                ? "bg-white dark:bg-gray-700 text-green-600 dark:text-green-400 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-250"
            }`}
          >
            BUY
          </button>
          <button
            type="button"
            onClick={() => {
              setOrderType("SELL");
              setError("");
            }}
            disabled={isLocked && isLoading}
            className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              orderType === "SELL"
                ? "bg-white dark:bg-gray-700 text-red-600 dark:text-red-400 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-250"
            }`}
          >
            SELL
          </button>
          <button
            type="button"
            onClick={() => {
              setOrderType("AUCTION");
              setError("");
            }}
            disabled={isLoading}
            className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              orderType === "AUCTION"
                ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-250"
            }`}
          >
            AUCTION
          </button>
        </div>

        {/* Display Fields Conditionally */}
        {orderType === "AUCTION" ? (
          /* AUCTION FIELDS */
          <div className="space-y-4">
            <div>
              <label htmlFor="auctionTitle" className="form-label">
                Auction Title
              </label>
              <input
                id="auctionTitle"
                type="text"
                required
                disabled={isLoading}
                value={auctionTitle}
                onChange={(e) => setAuctionTitle(e.target.value)}
                placeholder="e.g. 500kWh Solar Batch"
                className="form-input"
              />
            </div>

            <div>
              <label htmlFor="auctionBasePrice" className="form-label">
                Base Price (₹)
              </label>
              <input
                id="auctionBasePrice"
                type="number"
                min="1"
                required
                disabled={isLoading}
                value={auctionBasePrice}
                onChange={(e) => setAuctionBasePrice(e.target.value)}
                placeholder="Starting bid amount"
                className="form-input"
              />
            </div>

            <div>
              <label htmlFor="auctionStartTime" className="form-label">
                Start Time
              </label>
              <input
                id="auctionStartTime"
                type="datetime-local"
                min={minDateTime}
                required
                disabled={isLoading}
                value={auctionStartTime}
                onChange={(e) => setAuctionStartTime(e.target.value)}
                className="form-input text-gray-900 dark:text-white"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Auctions run exactly for 3 minutes.</p>
            </div>
          </div>
        ) : (
          /* BUY / SELL TRADING FIELDS */
          <div className="space-y-4">
            <div>
              <label htmlFor="quantity" className="form-label">
                Energy Quantity (kWh)
              </label>
              <input
                id="quantity"
                type="number"
                min="1"
                step="1"
                required
                disabled={isLocked || isLoading}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g. 1000"
                className="form-input"
              />
            </div>

            <div>
              <label htmlFor="price" className="form-label">
                Target Bid Price (Rs/kWh)
              </label>
              <input
                id="price"
                type="number"
                min="0.1"
                step="0.1"
                required
                disabled={isLocked || isLoading}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 42.5"
                className="form-input"
              />
            </div>
          </div>
        )}

        {error && (
          <div className="text-red-500 text-sm font-medium text-center bg-red-50 dark:bg-red-950/30 p-2 rounded">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || (isLocked && orderType !== "AUCTION")}
          className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-all cursor-pointer ${
            isLoading
              ? "bg-blue-400 cursor-not-allowed"
              : isLocked && orderType !== "AUCTION"
              ? "bg-gray-400 dark:bg-gray-700 cursor-not-allowed"
              : orderType === "BUY"
              ? "bg-green-600 hover:bg-green-700 active:bg-green-800"
              : orderType === "SELL"
              ? "bg-red-600 hover:bg-red-700 active:bg-red-800"
              : "bg-blue-600 hover:bg-blue-700 active:bg-blue-800"
          }`}
        >
          {isLoading
            ? "Processing..."
            : isLocked && orderType !== "AUCTION"
            ? "Market Locked"
            : orderType === "AUCTION"
            ? "Book Auction Slot"
            : "Submit " + orderType + " Order"}
        </button>
      </form>
    </div>
  );
}
