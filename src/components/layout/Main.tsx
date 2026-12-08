import { cn } from '@src/lib/utils';
import React from 'react';

export default function Main({
  children,
  className = '',
}: Readonly<{ children: React.ReactNode; className?: string }>) {
  return (
    <main className={cn('w-full overflow-hidden', className)}>{children}</main>
  );
}
