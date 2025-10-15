import type { SVGProps } from 'react';

export function SuvidhaSetuLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a10 10 0 1 0 10 10" />
      <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />
      <path d="M2 12h20" />
      <path d="M12 2a10 10 0 0 0-4.95 1.76" />
      <path d="M12 22a10 10 0 0 1-4.95-1.76" />
    </svg>
  );
}
