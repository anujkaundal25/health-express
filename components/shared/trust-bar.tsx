import { trustSignals } from "@/components/data/site";

/** Licensing & credentials strip. Used below the home hero, on every service page and in the footer. */
export default function TrustBar({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`trust-bar${compact ? " compact" : ""}`} aria-label="Licensing and credentials">
      <ul className={compact ? undefined : "wrap"}>
        {trustSignals.map((t) => (
          <li key={t}>
            <span aria-hidden="true">✓</span> {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
