import { cn } from '@/lib/utils';
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4.5 14.5c0-1.1.9-2 2-2h11c1.1 0 2 .9 2 2v3c0 1.1-.9 2-2 2h-11c-1.1 0-2-.9-2-2v-3Z" />
      <path d="M6.5 12.5v-6c0-2.2 1.8-4 4-4h3c2.2 0 4 1.8 4 4v6" />
    </svg>
  );
}
