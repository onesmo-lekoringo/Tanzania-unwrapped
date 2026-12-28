import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { destinations } from "@/data/destinations";

/**
 * Coordinates (in 0..200 x 0..200 viewBox) for each destination
 * plotted onto a simplified wireframe silhouette of Tanzania + Zanzibar.
 */
const TANZANIA_PINS: Record<string, { cx: number; cy: number; rx?: number; ry?: number }> = {
  serengeti: { cx: 88, cy: 48, rx: 14, ry: 10 },
  ngorongoro: { cx: 106, cy: 58, rx: 9, ry: 8 },
  kilimanjaro: { cx: 132, cy: 52, rx: 9, ry: 8 },
  "maasai-steppe": { cx: 118, cy: 76, rx: 14, ry: 12 },
  zanzibar: { cx: 164, cy: 100, rx: 8, ry: 12 },
  "southern-circuit": { cx: 108, cy: 132, rx: 22, ry: 14 },
};

const TanzaniaMiniMap = ({ slug }: { slug: string }) => {
  const pin = TANZANIA_PINS[slug] ?? { cx: 105, cy: 95, rx: 12, ry: 12 };

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-40 h-40 md:w-44 md:h-44 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
    >
      {/* Mainland Tanzania wireframe silhouette */}
      <path
        d="M52 24 L78 24 L94 34 L118 32 L138 46 L154 66 L152 88 L156 108 L154 128 L162 150 L152 164 L132 166 L112 162 L92 170 L74 156 L58 142 L44 128 L42 104 L36 86 L42 64 L40 44 Z"
        stroke="rgba(247, 241, 216, 0.72)"
        strokeWidth="1.35"
        strokeLinejoin="round"
        fill="rgba(247, 241, 216, 0.06)"
      />
      {/* Lake Victoria notch hint */}
      <path
        d="M54 24 C58 34, 72 38, 82 30"
        stroke="rgba(247, 241, 216, 0.45)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      {/* Pemba & Zanzibar islands */}
      <ellipse
        cx="166"
        cy="82"
        rx="2.6"
        ry="5.5"
        stroke="rgba(247, 241, 216, 0.75)"
        strokeWidth="1.2"
        fill={slug === "zanzibar" ? "hsl(var(--accent))" : "rgba(247, 241, 216, 0.1)"}
      />
      <ellipse
        cx="164"
        cy="100"
        rx="3.5"
        ry="8"
        stroke="rgba(247, 241, 216, 0.8)"
        strokeWidth="1.2"
        fill={slug === "zanzibar" ? "hsl(var(--accent))" : "rgba(247, 241, 216, 0.1)"}
      />
      {/* Mafia Island */}
      <ellipse
        cx="162"
        cy="122"
        rx="2.2"
        ry="4.2"
        stroke="rgba(247, 241, 216, 0.65)"
        strokeWidth="1"
        fill="rgba(247, 241, 216, 0.08)"
      />

      {/* Highlighted region glow in logo gold */}
      <ellipse
        cx={pin.cx}
        cy={pin.cy}
        rx={(pin.rx ?? 12) * 1.35}
        ry={(pin.ry ?? 12) * 1.35}
        fill="hsl(var(--accent) / 0.28)"
      />
      <ellipse
        cx={pin.cx}
        cy={pin.cy}
        rx={pin.rx ?? 10}
        ry={pin.ry ?? 10}
        fill="hsl(var(--accent) / 0.78)"
        stroke="hsl(var(--cream))"
        strokeWidth="1.2"
      />
      <circle cx={pin.cx} cy={pin.cy} r="2.8" fill="hsl(var(--cream))" />
    </svg>
  );
};

const formatIndex = (n: number) => String(n).padStart(2, "0");

const DestinationsShowcase = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const total = destinations.length;

  const getStepWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 316;
    const firstCard = track.firstElementChild as HTMLElement | null;
    if (!firstCard) return 316;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || "16") || 16;
    return firstCard.offsetWidth + gap;
  }, []);

  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStepWidth();
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const currentScroll = track.scrollLeft;

    setCanPrev(currentScroll > 4);
    setCanNext(currentScroll < maxScroll - 4);

    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }

    if (currentScroll >= maxScroll - 8) {
      setActiveIndex(total - 1);
      return;
    }

    const idx = Math.round(currentScroll / step);
    setActiveIndex(Math.min(total - 1, Math.max(0, idx)));
  }, [getStepWidth, total]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    syncScrollState();
    track.addEventListener("scroll", syncScrollState, { passive: true });
    window.addEventListener("resize", syncScrollState);
    return () => {
      track.removeEventListener("scroll", syncScrollState);
      window.removeEventListener("resize", syncScrollState);
    };
  }, [syncScrollState]);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.min(total - 1, Math.max(0, index));
    const step = getStepWidth();
    track.scrollTo({ left: clamped * step, behavior: "smooth" });
    setActiveIndex(clamped);
  };

  const handlePrev = () => scrollToIndex(activeIndex - 1);
  const handleNext = () => scrollToIndex(activeIndex + 1);

  return (
    <section
      aria-labelledby="where-we-operate-heading"
      className="py-24 md:py-36 bg-card overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] pl-6 md:pl-12 lg:pl-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-4 pr-6 lg:pr-4 flex flex-col justify-between">
            <div className="lg:pt-14 max-w-md">
              <h2
                id="where-we-operate-heading"
                className="font-display font-bold uppercase tracking-tight text-4xl md:text-5xl leading-[0.98]"
              >
                <span className="text-foreground">Where we </span>
                <span className="text-accent">operate</span>
              </h2>

              <p className="mt-8 text-base md:text-[17px] text-foreground/80 leading-relaxed">
                From the endless plains of the Serengeti and the volcanic floor of Ngorongoro
                Crater to the snow-capped summit of Kilimanjaro, we design private journeys across
                Tanzania&apos;s most extraordinary landscapes.
              </p>

              <p className="mt-5 text-base md:text-[17px] text-muted-foreground leading-relaxed">
                Whether you seek the raw solitude of the southern reserves or the turquoise spice
                shores of Zanzibar, every itinerary is crafted by Tanzanians who call these places
                home.
              </p>

              <Link
                to="/destinations"
                className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-foreground hover:text-accent transition-colors group"
              >
                Explore all destinations
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* VERTICALLY STACKED SQUARE CAROUSEL ARROWS */}
            <div className="mt-10 lg:mt-12 flex lg:flex-col items-end justify-start lg:justify-end gap-0 self-start lg:self-end">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canPrev}
                aria-label="Previous destination"
                className={`h-[52px] w-[52px] rounded-none flex items-center justify-center transition-colors border border-border/60 ${
                  canPrev
                    ? "bg-primary text-accent hover:bg-ink cursor-pointer"
                    : "bg-muted text-muted-foreground/40 cursor-not-allowed"
                }`}
              >
                <ChevronsLeft className="h-5 w-5 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canNext}
                aria-label="Next destination"
                className={`h-[52px] w-[52px] rounded-none flex items-center justify-center transition-colors border border-border/60 lg:border-t-0 ${
                  canNext
                    ? "bg-primary text-accent hover:bg-ink cursor-pointer"
                    : "bg-muted text-muted-foreground/40 cursor-not-allowed"
                }`}
              >
                <ChevronsRight className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>
          </div>

          {/* RIGHT FULL-BLEED PORTRAIT CAROUSEL COLUMN */}
          <div className="lg:col-span-8 min-w-0">
            <div
              ref={trackRef}
              className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pr-6 lg:pr-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {destinations.map((dest, idx) => (
                <article
                  key={dest.slug}
                  className="group relative flex-none w-[280px] sm:w-[300px] h-[500px] sm:h-[560px] rounded-none overflow-hidden snap-start bg-ink select-none"
                >
                  {/* Full-bleed photography */}
                  <img
                    src={dest.image}
                    alt={dest.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Resting gradient scrim + deeper hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/20 transition-colors duration-500 group-hover:from-ink/90 group-hover:via-ink/55 group-hover:to-ink/45" />

                  {/* Top-left numeral */}
                  <span className="absolute top-7 left-6 z-10 text-xs font-medium tracking-[0.14em] text-cream/80">
                    {formatIndex(idx + 1)}
                  </span>

                  {/* Hover SVG Tanzania map outline with highlighted region */}
                  <div className="pointer-events-none absolute inset-x-0 top-14 z-10 flex items-center justify-center opacity-0 translate-y-2 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0">
                    <TanzaniaMiniMap slug={dest.slug} />
                  </div>

                  {/* Bottom-left title + hover-expanding editorial summary */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6 flex flex-col justify-end">
                    <h3 className="font-display font-bold uppercase tracking-wide text-2xl sm:text-[26px] leading-tight text-cream">
                      {dest.title}
                    </h3>
                    <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="pt-3 text-sm leading-relaxed text-cream/90 opacity-0 transition-opacity duration-500 delay-75 group-hover:opacity-100 line-clamp-4">
                          {dest.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Full-card overlay link */}
                  <Link
                    to={`/destinations/${dest.slug}`}
                    aria-label={`Explore ${dest.title}`}
                    className="absolute inset-0 z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                  />
                </article>
              ))}
            </div>

            {/* SEGMENTED PROGRESS BAR */}
            <div className="mt-7 pr-6 md:pr-12 lg:pr-20 flex items-center gap-4">
              <span className="text-xs font-medium tracking-[0.14em] text-foreground/75 tabular-nums">
                {formatIndex(1)}
              </span>
              <div className="flex-1 flex items-center gap-1.5" role="tablist" aria-label="Destinations progress">
                {destinations.map((dest, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={dest.slug}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Go to ${dest.title}`}
                      onClick={() => scrollToIndex(idx)}
                      className="group/seg flex-1 py-2 focus:outline-none"
                    >
                      <span
                        className={`block h-[2px] w-full rounded-none transition-colors duration-300 ${
                          isActive
                            ? "bg-accent"
                            : "bg-border group-hover/seg:bg-foreground/40"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-medium tracking-[0.14em] text-foreground/75 tabular-nums">
                {formatIndex(total)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationsShowcase;

