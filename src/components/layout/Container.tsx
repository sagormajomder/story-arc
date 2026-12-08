import React from 'react';
import { cn } from '@src/lib/utils';

export default function Container({
  children,
  className,
}: Readonly<{ children: React.ReactNode; className?: string }>) {
  return (
    <div className={cn('mx-auto max-w-7xl px-4', className)}>{children}</div>
  );
}
