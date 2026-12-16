'use client';

import { useTime, useWindowSize } from '@/lib/hooks';
import { cn } from '@/lib/utils';

export default function Info({ show }: { show: string[] }) {
  const { width } = useWindowSize();

  if (width < 1000) {
    return null;
  }

  return (
    <>
      {show.includes('time') && <Time className="top-4 left-4" />}
      {show.includes('screen') && <ScreenSize className="bottom-4 left-4" />}
    </>
  );
}

export function Time({ className }: { className?: string }) {
  const time = useTime();

  return (
    <div
      className={cn(
        'fixed top-4 left-4 z-50 font-x text-gray-600 text-xs tracking-wider dark:text-gray-300',
        className
      )}
    >
      {time}
    </div>
  );
}

export function ScreenSize({ className }: { className?: string }) {
  const { width, height } = useWindowSize();

  return (
    <div
      className={cn(
        'fixed bottom-4 left-4 z-50 font-x text-gray-600 text-xs tracking-wider dark:text-gray-300',
        className
      )}
    >
      {width} x {height}
    </div>
  );
}
