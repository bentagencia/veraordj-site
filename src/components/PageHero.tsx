import { SolMark } from "./brand/Marks";

// Abertura padrão das páginas internas.
export default function PageHero({
  eyebrow,
  title,
  italic,
  intro,
  tone = "cream",
  image,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  intro?: string;
  tone?: "cream" | "sky" | "grena" | "verde" | "laranja";
  image?: string;
}) {
  const dark = tone !== "cream" && tone !== "verde";
  return (
    <section className={`page-hero page-hero--${tone} ${image ? "page-hero--image" : ""}`} data-theme={dark || image ? "dark" : undefined}>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="page-hero__img" src={image} alt="" />
      )}
      <div className="page-hero__inner">
        <p className="eyebrow page-hero__eyebrow">
          <SolMark className="eyebrow__sol" />
          {eyebrow}
        </p>
        <h1 className="page-hero__title">
          {title}
          {italic && (
            <>
              {" "}
              <em>{italic}</em>
            </>
          )}
        </h1>
        {intro && <p className="page-hero__intro">{intro}</p>}
      </div>
    </section>
  );
}
