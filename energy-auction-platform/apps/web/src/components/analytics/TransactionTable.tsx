"use client";

import React from "react";

interface Transaction {
  id: string;
  tradeId: string;
  executionPrice: number;
  totalUnits: number;
  status: "Filled" | "Matched";
  date: string;
}

const mockTransactions: Transaction[] = [
  { id: "1", tradeId: "TRD-8A2F9", executionPrice: 42.50, totalUnits: 1500, status: "Filled", date: "2026-06-05T10:23:00Z" },
  { id: "2", tradeId: "TRD-3B7C1", executionPrice: 38.20, totalUnits: 800, status: "Matched", date: "2026-06-05T09:45:00Z" },
  { id: "3", tradeId: "TRD-9D4E2", executionPrice: 45.00, totalUnits: 2200, status: "Filled", date: "2026-06-04T16:30:00Z" },
  { id: "4", tradeId: "TRD-1F5A6", executionPrice: 35.75, totalUnits: 500, status: "Matched", date: "2026-06-04T11:15:00Z" },
  { id: "5", tradeId: "TRD-7C8B4", executionPrice: 40.10, totalUnits: 1250, status: "Filled", date: "2026-06-03T14:05:00Z" },
];

export default function TransactionTable() {
  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="p-6 border-b border-gray-100 dark:border-gray-800">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
          Historical Transactions
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-4 font-medium">Trade ID</th>
              <th scope="col" className="px-6 py-4 font-medium">Date & Time</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">Final Execution Price</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">Total Units Traded</th>
              <th scope="col" className="px-6 py-4 font-medium text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {mockTransactions.map((tx) => {
              const statusClass = tx.status === "Filled"
                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800"
                : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-200 dark:border-green-800";
              const spanClass = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium " + statusClass;
              return (
                <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-200">
                    {tx.tradeId}
                  </td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                    {new Date(tx.date).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right text-gray-900 dark:text-gray-200 font-medium">
                    {tx.executionPrice.toFixed(2)} ₹
                  </td>
                  <td className="px-6 py-4 text-right text-gray-900 dark:text-gray-200">
                    {tx.totalUnits.toLocaleString()} kWh
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={spanClass}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              );
            })}
            {mockTransactions.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                  No historical transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
