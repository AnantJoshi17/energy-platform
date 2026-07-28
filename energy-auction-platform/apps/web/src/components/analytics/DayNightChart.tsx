"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceArea
} from "recharts";

const mockData = [
  { time: "00:00", price: 35 },
  { time: "01:00", price: 32 },
  { time: "02:00", price: 30 },
  { time: "03:00", price: 30 },
  { time: "04:00", price: 32 },
  { time: "05:00", price: 35 },
  { time: "06:00", price: 45 },
  { time: "07:00", price: 65 },
  { time: "08:00", price: 80 },
  { time: "09:00", price: 75 },
  { time: "10:00", price: 40 },
  { time: "11:00", price: 20 },
  { time: "12:00", price: 10 },
  { time: "13:00", price: 8 },
  { time: "14:00", price: 12 },
  { time: "15:00", price: 18 },
  { time: "16:00", price: 30 },
  { time: "17:00", price: 60 },
  { time: "18:00", price: 95 },
  { time: "19:00", price: 120 },
  { time: "20:00", price: 110 },
  { time: "21:00", price: 90 },
  { time: "22:00", price: 65 },
  { time: "23:00", price: 45 },
  { time: "24:00", price: 35 },
];

export default function DayNightChart() {
  return (
    <div className="w-full h-full min-h-[400px] p-6 bg-white rounded-xl shadow-sm border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
      <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-100">
        24-Hour Energy Market Prices
      </h2>
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={mockData}
            margin={{
              top: 5,
              right: 20,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
            <XAxis 
              dataKey="time" 
              tick={{ fontSize: 12 }} 
              interval="preserveStartEnd" 
              minTickGap={20}
              stroke="#888888"
            />
            <YAxis 
              tick={{ fontSize: 12 }} 
              stroke="#888888"
              unit="₹" 
            />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              labelStyle={{ fontWeight: 'bold', color: '#374151' }}
              itemStyle={{ color: '#2563eb' }}
            />
            <Legend verticalAlign="top" height={36} />
            
            {/* Highlight Peak Solar Hours */}
            <ReferenceArea x1="10:00" x2="16:00" strokeOpacity={0.3} fill="#fef08a" fillOpacity={0.15} />
            
            {/* Highlight Evening Peak Hours */}
            <ReferenceArea x1="17:00" x2="22:00" strokeOpacity={0.3} fill="#fca5a5" fillOpacity={0.15} />

            <Line
              type="monotone"
              dataKey="price"
              name="Market Price (₹/kWh)"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, strokeWidth: 0, fill: "#2563eb" }}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 flex flex-wrap gap-4 text-sm justify-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#fef08a] border border-yellow-200"></div>
          <span className="text-gray-600 dark:text-gray-400">Peak Solar (Price Drop)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#fca5a5] border border-red-200"></div>
          <span className="text-gray-600 dark:text-gray-400">Evening Peak (Price Spike)</span>
        </div>
      </div>
    </div>
  );
}
