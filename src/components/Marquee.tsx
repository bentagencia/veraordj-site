import { SolMark } from "./brand/Marks";

export default function Marquee({ items, tone = "grena" }: { items: string[]; tone?: "grena" | "sun" | "cream" }) {
  const row = (
    <div className="marquee__row">
      {items.map((t, i) => (
        <span key={i} className="marquee__item">
          {t}
          <SolMark className="marquee__sol" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee marquee--${tone}`} aria-label={items.join(", ")}>
      <div className="marquee__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}
