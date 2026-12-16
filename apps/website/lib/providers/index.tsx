'use client';

import { DesignSystemProvider } from '@repo/design-system';
import { Provider as JotaiProvider } from 'jotai';
import type { Session } from 'next-auth';
import { SessionProvider } from 'next-auth/react';

export function Providers({
  children,
  session,
  ...props
}: {
  children: React.ReactNode;
  session: Session | null;
}) {
  return (
    <DesignSystemProvider>
      <SessionProvider session={session}>
        <JotaiProvider>
          {children}
        </JotaiProvider>
      </SessionProvider>
    </DesignSystemProvider>
  );
}
