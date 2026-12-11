export default function HeroPortrait() {
  return (
    <div className="hero-portrait">
      <img
        className="hero-cutout"
        src="/images/jan-christopher-buen-cutout-720.webp"
        srcSet="/images/jan-christopher-buen-cutout-360.webp 360w, /images/jan-christopher-buen-cutout-540.webp 540w, /images/jan-christopher-buen-cutout-720.webp 720w"
        sizes="(max-width: 363px) calc(100vw - 66px), (max-width: 760px) 298px, (max-width: 900px) calc(40vw - 62px), 298px"
        alt="Jan Christopher Buen"
        width="720"
        height="1008"
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
    </div>
  )
}
