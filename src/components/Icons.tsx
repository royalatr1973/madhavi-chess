type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24" };

export const SearchIcon = ({ className = "h-6 w-6" }: P) => (
  <svg {...base} className={className} aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
export const UserIcon = ({ className = "h-6 w-6" }: P) => (
  <svg {...base} className={className} aria-hidden><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>
);
export const HeartIcon = ({ className = "h-6 w-6", filled = false }: P & { filled?: boolean }) => (
  <svg {...base} fill={filled ? "currentColor" : "none"} className={className} aria-hidden>
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
  </svg>
);
export const BagIcon = ({ className = "h-6 w-6" }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M5 8h14l-1 13H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
);
export const ChevronDown = ({ className = "h-4 w-4" }: P) => (
  <svg {...base} className={className} aria-hidden><path d="m6 9 6 6 6-6" /></svg>
);
export const MenuIcon = ({ className = "h-6 w-6" }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M4 6h16M4 12h16M4 18h16" /></svg>
);
export const ListIcon = ({ className = "h-6 w-6" }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M9 4h6v3H9z" /><path d="M7 5.5H5v15h14v-15h-2" /><path d="M9 12h6M9 16h4" /></svg>
);
export const CloseIcon = ({ className = "h-6 w-6" }: P) => (
  <svg {...base} className={className} aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
);
