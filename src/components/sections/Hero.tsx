import Link from "next/link";
import { ArrowRight, ChevronDown, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";

export function Hero() {
  return (
    <section className="hero-backdrop hero-light min-h-screen pt-28 text-[var(--color-text-primary)]">
      <div className="hero-glow-primary" />
      <div className="hero-glow-secondary" />
      <div className="hero-light-grid pointer-events-none absolute inset-0" />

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

        <div className="hero-showcase-wrap mt-16 w-full">
          <div className="hero-showcase">
            <div className="hero-showcase-orbit hero-showcase-orbit-a" />
            <div className="hero-showcase-orbit hero-showcase-orbit-b" />
            <div className="hero-showcase-orbit hero-showcase-orbit-c" />
            <div className="hero-showcase-center-glow" />

            <div className="hero-showcase-card hero-showcase-card-top">
              <span className="hero-showcase-card-label">Discover</span>
              <strong>Clarity</strong>
            </div>

            <div className="hero-showcase-card hero-showcase-card-left">
              <span className="hero-showcase-card-label">Practice</span>
              <strong>Confidence</strong>
            </div>

            <div className="hero-showcase-card hero-showcase-card-right">
              <span className="hero-showcase-card-label">Progress</span>
              <strong>Outcomes</strong>
            </div>

            <div className="hero-showcase-core">
              <div className="hero-showcase-core-badge">
                <Sparkles className="h-4 w-4" />
                <span>SPARK</span>
              </div>
              <div className="hero-showcase-core-title">Potential</div>
              <div className="hero-showcase-core-line" />
              <div className="hero-showcase-core-subtitle">into motion</div>
            </div>

            <div className="hero-showcase-caption">
              Designed to make people lean in, stay curious, and want to see
              what Spark can unlock next.
            </div>
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="#trust-bar"
            className="scroll-cue flex items-center gap-3 rounded-full border border-[rgb(10_22_40_/_0.08)] bg-[rgb(255_255_255_/_0.72)] px-5 py-3 text-[var(--color-text-primary)] shadow-[var(--shadow-sm)] backdrop-blur-sm"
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
