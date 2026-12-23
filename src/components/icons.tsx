// Paths from Lucide (ISC licence), https://lucide.dev
const PATHS = {
  map: ["M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15", "M9 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0", "M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0"],
  chart: ["M3 3v16a2 2 0 0 0 2 2h16", "m19 9-5 5-4-4-3 3"],
  compass: ["m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0"],
  list: ["m3 17 2 2 4-4", "m3 7 2 2 4-4", "M13 6h8", "M13 12h8", "M13 18h8"],
  library: ["m16 6 4 14", "M12 6v14", "M8 8v12", "M4 4v16"],
  check: ["M20 6 9 17l-5-5"],
  x: ["M18 6 6 18", "m6 6 12 12"],
};
export function Icon({ name, size = 18, className, stroke = 1.5 }: { name: keyof typeof PATHS; size?: number; className?: string; stroke?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
