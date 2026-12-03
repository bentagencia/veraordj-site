// Seta diagonal fina, desenhada em SVG para não virar emoji no iPhone.
export default function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 18L18 6M8 6h10v10" />
    </svg>
  );
}
