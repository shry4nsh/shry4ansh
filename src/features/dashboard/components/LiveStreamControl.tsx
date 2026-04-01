'use client';

import { memo } from 'react';
import { Radio, Square, Zap } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { useLiveDataStream } from '@/src/features/dashboard/hooks/useLiveDataStream';

/**
 * Admin-only control to simulate WebSocket-like live data streaming.
 * Demonstrates the pattern of real-time data ingestion with RAF batching.
 */
export const LiveStreamControl = memo(function LiveStreamControl() {
  const { isStreaming, streamCount, startStream, stopStream } = useLiveDataStream();

  return (
    <div className="flex items-center gap-3">
      {isStreaming && (
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-danger-500)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-danger-500)]" />
          </span>
          <Badge variant="danger">
            <Zap size={10} />
            Live · {streamCount} updates
          </Badge>
        </div>
      )}
      {isStreaming ? (
        <Button variant="danger" size="sm" onClick={stopStream}>
          <Square size={12} />
          Stop Stream
        </Button>
      ) : (
        <Button variant="secondary" size="sm" onClick={startStream}>
          <Radio size={14} />
          Simulate Live Updates
        </Button>
      )}
    </div>
  );
});
