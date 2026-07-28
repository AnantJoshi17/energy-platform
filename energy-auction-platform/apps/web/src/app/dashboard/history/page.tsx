import React from "react";
import DayNightChart from "@/components/analytics/DayNightChart";
import TransactionTable from "@/components/analytics/TransactionTable";

export default function HistoryPage() {
  return (
    <div className="flex flex-col gap-8 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="w-full bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 shadow-sm border border-gray-100 dark:border-gray-800">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          Metrics & History
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Review your energy trading performance, pricing trends, and past transactions.
        </p>
      </div>

      {/* Top: Chart */}
      <div className="w-full">
        <DayNightChart />
      </div>

      {/* Bottom: Table */}
      <div className="w-full">
        <TransactionTable />
      </div>
    </div>
  );
}
