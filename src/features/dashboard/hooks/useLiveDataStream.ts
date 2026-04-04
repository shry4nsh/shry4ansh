'use client';

import { useRef, useState, useCallback } from 'react';
import { useAppStore } from '@/src/store';
import type { Transaction, TransactionCategory, TransactionType } from '@/src/lib/types';

const CATEGORIES: TransactionCategory[] = [
  'Food', 'Shopping', 'Rent', 'Utilities', 'Entertainment', 'Investments', 'Salary', 'Others',
];

const DESCRIPTIONS: Record<TransactionCategory, string[]> = {
  Food: ['Swiggy order', 'Zomato delivery', 'Grocery run at DMart', 'Cafe coffee day', 'Street food'],
  Shopping: ['Amazon order', 'Flipkart purchase', 'Myntra clothing', 'Decathlon sports gear'],
  Rent: ['Monthly rent payment', 'Maintenance charges'],
  Utilities: ['Electricity bill', 'Water bill', 'Internet recharge', 'Gas bill'],
  Entertainment: ['Netflix subscription', 'Movie tickets', 'Concert tickets', 'Spotify premium'],
  Investments: ['SIP payment', 'Stock purchase', 'PPF deposit', 'Gold ETF'],
  Salary: ['Monthly salary credit', 'Bonus payment', 'Freelance payment'],
  Others: ['ATM withdrawal', 'Gift purchase', 'Medical expense', 'Insurance premium'],
};

function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomTransaction(): Transaction {
  const type: TransactionType = Math.random() > 0.35 ? 'expense' : 'income';
  const category = type === 'income'
    ? randomPick(['Salary', 'Investments', 'Others'] as TransactionCategory[])
    : randomPick(CATEGORIES.filter((c) => c !== 'Salary'));

  const descriptions = DESCRIPTIONS[category];
  const description = randomPick(descriptions);

  const amount = type === 'income'
    ? Math.round((5000 + Math.random() * 40000) / 100) * 100
    : Math.round((100 + Math.random() * 8000) / 50) * 50;

  // Random date in the current month
  const now = new Date();
  const day = Math.max(1, Math.min(now.getDate(), 28));
  const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return {
    id: `live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    date,
    description: `[LIVE] ${description}`,
    amount,
    type,
    category,
    account: randomPick(['Savings', 'Credit Card', 'Wallet']),
    direction: type === 'income' ? 'inflow' as const : 'outflow' as const,
    group: type === 'income' ? 'customer_payment' as const : 'vendor_payout' as const,
    status: 'pending' as const,
    currency: 'INR',
  };
}

/**
 * Simulates a WebSocket-like live data stream using setInterval + requestAnimationFrame batching.
 *
 * Industry pattern: In real financial systems, data arrives via WebSocket and is batched
 * before applying to state to avoid render thrashing. This hook demonstrates that pattern
 * by generating random transactions at 1-second intervals, collecting them in a buffer,
 * and flushing to state via requestAnimationFrame for smooth 60fps rendering.
 */
export function useLiveDataStream() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamCount, setStreamCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const bufferRef = useRef<Transaction[]>([]);
  const rafRef = useRef<number | null>(null);
  const countRef = useRef(0);

  const MAX_UPDATES = 10; // Stop after 10 updates

  const flushBuffer = useCallback(() => {
    const buffer = bufferRef.current;
    if (buffer.length === 0) return;

    // Batch: apply all buffered transactions in a SINGLE state update
    // This is the key pattern — instead of N individual state updates causing N re-renders,
    // we batch all incoming data into one update via requestAnimationFrame
    const toFlush = [...buffer];
    bufferRef.current = [];

    useAppStore.getState().addBatchTransactions(toFlush);
  }, []);

  const startStream = useCallback(() => {
    if (isStreaming) return;

    setIsStreaming(true);
    countRef.current = 0;
    setStreamCount(0);

    intervalRef.current = setInterval(() => {
      if (countRef.current >= MAX_UPDATES) {
        stopStream();
        return;
      }

      // Generate 1-3 transactions per tick (simulating burst data)
      const batchSize = 1 + Math.floor(Math.random() * 2);
      for (let i = 0; i < batchSize; i++) {
        bufferRef.current.push(generateRandomTransaction());
      }

      countRef.current += batchSize;
      setStreamCount(countRef.current);

      // Schedule flush on next animation frame for smooth rendering
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        flushBuffer();
      });
    }, 1000);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isStreaming, flushBuffer]);

  const stopStream = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    // Flush any remaining buffered data
    flushBuffer();
    setIsStreaming(false);
  }, [flushBuffer]);

  return {
    isStreaming,
    streamCount,
    startStream,
    stopStream,
  };
}
