import Link from "next/link";
import { ArrowRight, ChevronDown, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section
      className={cn(
        styles.heroBackdrop,
        styles.heroLight,
        "min-h-screen pt-28 text-[var(--color-text-primary)]",
      )}
    >
      <div className={styles.heroGlowPrimary} />
      <div className={styles.heroGlowSecondary} />
      <div className={cn(styles.heroLightGrid, "pointer-events-none absolute inset-0")} />

      <div className="shell relative flex min-h-[calc(100vh-7rem)] flex-col items-center justify-center pb-20 text-center">
        <div className="max-w-4xl">
          <Label className="mx-auto" variant="accent">
            Transforming Learning Globally
          </Label>
          <Display
            as="h1"
            size="7xl"
            font="body"
            balance
            className="mt-8 max-w-4xl font-extrabold tracking-[-0.05em]"
          >
            A Sharper Way To Build Skills, Confidence, And Career Momentum
          </Display>
          <Text
            size="xl"
            className="mx-auto mt-6 max-w-2xl text-[var(--color-text-secondary)]"
          >
            Premium learning experiences for organisations and institutions that
            want people to feel capable faster.
          </Text>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
              <Link href="/contact">Start With Spark</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              leftIcon={<PlayCircle className="h-4 w-4" />}
              className="text-[var(--color-text-primary)]"
            >
              <Link href="/services">See How It Works</Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {[
              "Corporate training",
              "Campus skilling",
              "Global employability",
              "Brain Gym",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[rgb(10_22_40_/_0.08)] bg-[rgb(255_255_255_/_0.72)] px-4 py-2 text-[length:var(--text-xs)] font-medium text-[var(--color-text-secondary)] shadow-[var(--shadow-sm)] backdrop-blur-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className={cn(styles.heroShowcaseWrap, "mt-16 w-full")}>
          <div className={styles.heroShowcase}>
            <div className={cn(styles.heroShowcaseOrbit, styles.heroShowcaseOrbitA)} />
            <div className={cn(styles.heroShowcaseOrbit, styles.heroShowcaseOrbitB)} />
            <div className={cn(styles.heroShowcaseOrbit, styles.heroShowcaseOrbitC)} />
            <div className={styles.heroShowcaseCenterGlow} />

            <div className={cn(styles.heroShowcaseCard, styles.heroShowcaseCardTop)}>
              <span className={styles.heroShowcaseCardLabel}>Discover</span>
              <strong>Clarity</strong>
            </div>

            <div className={cn(styles.heroShowcaseCard, styles.heroShowcaseCardLeft)}>
              <span className={styles.heroShowcaseCardLabel}>Practice</span>
              <strong>Confidence</strong>
            </div>

            <div className={cn(styles.heroShowcaseCard, styles.heroShowcaseCardRight)}>
              <span className={styles.heroShowcaseCardLabel}>Progress</span>
              <strong>Outcomes</strong>
            </div>

            <div className={styles.heroShowcaseCore}>
              <div className={styles.heroShowcaseCoreBadge}>
                <Sparkles className="h-4 w-4" />
                <span>SPARK</span>
              </div>
              <div className={styles.heroShowcaseCoreTitle}>Potential</div>
              <div className={styles.heroShowcaseCoreLine} />
              <div className={styles.heroShowcaseCoreSubtitle}>into motion</div>
            </div>

            <div className={styles.heroShowcaseCaption}>
              Designed to make people lean in, stay curious, and want to see
              what Spark can unlock next.
            </div>
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="#trust-bar"
            className={cn(
              styles.scrollCue,
              "flex items-center gap-3 rounded-full border border-[rgb(10_22_40_/_0.08)] bg-[rgb(255_255_255_/_0.72)] px-5 py-3 text-[var(--color-text-primary)] shadow-[var(--shadow-sm)] backdrop-blur-sm",
            )}
            aria-label="Scroll to trusted organizations section"
          >
            <span className="text-[length:var(--text-xs)] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
              Scroll to experience Spark
            </span>
            <ChevronDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
