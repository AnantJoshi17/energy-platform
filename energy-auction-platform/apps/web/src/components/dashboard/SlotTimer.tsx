'use client';

import React, { useState, useEffect } from 'react';

interface SlotTimerProps {
  /** Callback fired when the timer hits zero to disable submissions */
  onDisableStateChange?: (isDisabled: boolean) => void;
}

const FIFTEEN_MINUTES = 15 * 60;

export default function SlotTimer({ onDisableStateChange }: SlotTimerProps) {
  const [timeLeft, setTimeLeft] = useState(FIFTEEN_MINUTES);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, []);

  useEffect(() => {
    if (timeLeft === 0) {
      // Disable input submissions in the parent
      onDisableStateChange?.(true);

      // Loop the timer back to 15:00 after holding at 00:00 for 1 second
      const resetTimeout = setTimeout(() => {
        setTimeLeft(FIFTEEN_MINUTES);
        // Re-enable input submissions in the parent for the next slot
        onDisableStateChange?.(false);
      }, 1000);

      return () => clearTimeout(resetTimeout);
    }
  }, [timeLeft, onDisableStateChange]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
      <span className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">
        Trading Slot Time
      </span>
      <div 
        className={`text-4xl font-mono font-bold tracking-wider ${
          timeLeft <= 60 ? 'text-red-600 dark:text-red-500' : 'text-indigo-600 dark:text-indigo-400'
        }`}
      >
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>
      {timeLeft === 0 && (
        <span className="text-xs text-red-500 mt-2 font-semibold uppercase tracking-wide">
          Submissions Closed
        </span>
      )}
    </div>
  );
}
