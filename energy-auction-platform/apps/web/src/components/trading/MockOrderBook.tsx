"use client";

import React from "react";

const mockBuyOrders = [
  { id: "b1", price: 42.50, quantity: 1500 },
  { id: "b2", price: 42.45, quantity: 800 },
  { id: "b3", price: 42.30, quantity: 2200 },
  { id: "b4", price: 42.10, quantity: 500 },
  { id: "b5", price: 42.00, quantity: 1250 },
];

const mockSellOrders = [
  { id: "s1", price: 42.55, quantity: 1000 },
  { id: "s2", price: 42.60, quantity: 400 },
  { id: "s3", price: 42.75, quantity: 1800 },
  { id: "s4", price: 42.80, quantity: 600 },
  { id: "s5", price: 43.00, quantity: 950 },
];

export default function MockOrderBook() {
  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="p-6 border-b border-gray-100 dark:border-gray-800">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
          Active Hidden Market Bids
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Top buying and selling orders currently resting in the order book.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-gray-800">
        {/* Buy Orders (Green) */}
        <div className="p-0">
          <div className="px-6 py-3 bg-green-50/50 dark:bg-green-900/10 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
            <h3 className="font-medium text-green-700 dark:text-green-500">Top Buying Orders</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3 font-medium">Price (₹)</th>
                  <th scope="col" className="px-6 py-3 font-medium text-right">Quantity (kWh)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                {mockBuyOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-green-50/50 dark:hover:bg-green-900/10 transition-colors">
                    <td className="px-6 py-3 font-medium text-green-600 dark:text-green-400">
                      {order.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-3 text-right text-gray-700 dark:text-gray-300">
                      {order.quantity.toLocaleString()}
                    </td>
                  </tr>
                ))}
                {mockBuyOrders.length === 0 && (
                  <tr>
                    <td colSpan={2} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                      No buy orders available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sell Orders (Red) */}
        <div className="p-0">
          <div className="px-6 py-3 bg-red-50/50 dark:bg-red-900/10 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
            <h3 className="font-medium text-red-700 dark:text-red-500">Top Selling Orders</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3 font-medium">Price (₹)</th>
                  <th scope="col" className="px-6 py-3 font-medium text-right">Quantity (kWh)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                {mockSellOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-red-50/50 dark:hover:bg-red-900/10 transition-colors">
                    <td className="px-6 py-3 font-medium text-red-600 dark:text-red-400">
                      {order.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-3 text-right text-gray-700 dark:text-gray-300">
                      {order.quantity.toLocaleString()}
                    </td>
                  </tr>
                ))}
                {mockSellOrders.length === 0 && (
                  <tr>
                    <td colSpan={2} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                      No sell orders available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
