/**
 * Signature décorative de la maison Moriah Gift :
 * - BrandWatermark : grand filigrane sculptural du logo officiel fondu dans le velours ou le papier.
 * - BrandMotif : trame jacquard subtile répétant le logo en diagonale (effet doublure de coffret).
 */
export function BrandWatermark({
  tone = "dark",
  position = "right",
  className = "",
}: {
  tone?: "dark" | "light";
  position?: "right" | "left" | "center";
  className?: string;
}) {
  const src =
    tone === "dark"
      ? "/assets/brand/moriah-gift-blanc.webp"
      : "/assets/brand/moriah-gift-bordeaux.webp";

  const posCls =
    position === "left"
      ? "-left-20 top-1/2 -translate-y-1/2"
      : position === "center"
        ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        : "-right-16 top-1/2 -translate-y-1/2";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute select-none ${posCls} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={641}
        height={327}
        loading="lazy"
        decoding="async"
        className={`w-[320px] max-w-none sm:w-[440px] lg:w-[540px] ${
          tone === "dark" ? "opacity-[0.06]" : "opacity-[0.045]"
        }`}
      />
    </div>
  );
}

export function BrandMotif({
  tone = "dark",
  className = "",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const src =
    tone === "dark"
      ? "/assets/brand/moriah-gift-blanc.webp"
      : "/assets/brand/moriah-gift-bordeaux.webp";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      style={{
        maskImage:
          "radial-gradient(ellipse 85% 75% at 50% 48%, black 15%, transparent 92%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 75% at 50% 48%, black 15%, transparent 92%)",
      }}
    >
      <div
        className={`absolute -inset-24 -rotate-[12deg] ${
          tone === "dark" ? "opacity-[0.04]" : "opacity-[0.032]"
        }`}
        style={{
          backgroundImage: `url('${src}')`,
          backgroundRepeat: "repeat",
          backgroundSize: "190px auto",
          backgroundPosition: "center",
        }}
      />
    </div>
  );
}
