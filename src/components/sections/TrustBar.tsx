import { Text } from "@/components/ui/Text";
import { trustLogos } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import styles from "./TrustBar.module.css";

export function TrustBar() {
  const repeatedLogos = [...trustLogos, ...trustLogos];

  return (
    <section id="trust-bar" className="overflow-hidden bg-[var(--color-bg-subtle)] py-6">
      <div className="shell flex flex-col gap-6 lg:flex-row lg:items-center">
        <Text
          size="sm"
          weight="semibold"
          className="shrink-0 uppercase tracking-[0.14em] text-[var(--color-text-secondary)]"
        >
          Trusted by leading organizations
        </Text>

        <div className={cn(styles.maskFadeX, "overflow-hidden")}>
          <div className={styles.marqueeTrack}>
            {repeatedLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className={cn(
                  styles.statShimmer,
                  "flex min-w-[11rem] items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-border-default)] bg-[var(--color-neutral-0)] px-6 py-4 text-[length:var(--text-sm)] font-semibold text-[var(--color-text-muted)] shadow-[var(--shadow-sm)]",
                )}
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
