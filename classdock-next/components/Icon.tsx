import type { Glyph } from "@/lib/content";

/** 3D-style rounded icon tile. Glyphs live in <SvgSprite />. */
export default function Tile({
  glyph, tone = "", size = "",
}: { glyph: Glyph; tone?: string; size?: "sm" | "lg" | "" }) {
  return (
    <span className={`t3d ${tone} ${size}`.replace(/\s+/g, " ").trim()}>
      <svg aria-hidden="true"><use href={`#g-${glyph}`} /></svg>
    </span>
  );
}
