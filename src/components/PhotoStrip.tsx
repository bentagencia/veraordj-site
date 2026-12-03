import { FOTOS } from "@/content/site";

// Tira de fotos reais da temporada rolando devagar. Pausa no hover.
export default function PhotoStrip() {
  const row = (
    <div className="strip__row">
      {FOTOS.map((f, i) => (
        <figure key={f.src} className={`strip__item ${i % 2 ? "strip__item--low" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f.src} alt={f.alt} loading="lazy" />
        </figure>
      ))}
    </div>
  );
  return (
    <div className="strip" aria-label="Momentos da temporada RdJ">
      <div className="strip__track">
        {row}
        <div aria-hidden="true">{row}</div>
      </div>
    </div>
  );
}
