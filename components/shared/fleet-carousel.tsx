"use client";

import { fleetPhotos } from "@/components/data/site";

const FALLBACK = "/images/home/fleet-hero.webp";

/** Rotating 3D ring of real fleet photos. Pauses on hover. */
export default function FleetCarousel() {
  const n = fleetPhotos.length;
  // Distance of each photo from the ring centre (px), sized so neighbouring
  // photos (300px wide) leave a small gap instead of overlapping.
  const itemWidth = 300;
  const gap = 28;
  const radius = Math.round((itemWidth + gap) / (2 * Math.tan(Math.PI / n)));
  return (
    <section className="gallery" aria-label="Our fleet photos">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="eyebrow">Our Fleet</div>
          <h2>
            Wheelchair &amp; Stretcher <span className="gold">Transport</span>
          </h2>
          <p>Safe, reliable and comfortable rides across Brooklyn and Staten Island.</p>
          <div className="divider" />
        </div>
        <div className="carousel reveal">
          <div className="carousel-floor" />
          <div className="carousel-ring">
            {fleetPhotos.map(({ src, alt }, i) => (
              <div
                key={src}
                className="carousel-item"
                style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(${radius}px)` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith(FALLBACK)) e.currentTarget.src = FALLBACK;
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
