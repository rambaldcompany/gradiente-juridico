import { cn } from "@/lib/utils";

export function Nabla({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 42" fill="none" className={cn("size-8", className)} aria-hidden>
      <path d="M24 1.5 46.5 40.5H1.5Z" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
