"use client";

import * as React from "react";
import { Display } from "@/components/ui/Display";
import { Text } from "@/components/ui/Text";
import { highlightStats } from "@/lib/site-data";

function AnimatedValue({
  value,
  prefix,
  suffix,
  active,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  active: boolean;
}) {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!active) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      setCount(value);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let frame = 0;

    const tick = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <>
      {prefix}
      {Intl.NumberFormat("en-IN").format(count)}
      {suffix}
    </>
  );
}

export function Stats() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const [active, setActive] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 },
    );

    const node = sectionRef.current;
    if (node) observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-space bg-[var(--color-brand-primary)]"
    >
      <div className="shell grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {highlightStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[var(--radius-2xl)] border border-[rgb(255_255_255_/_0.08)] bg-[rgb(255_255_255_/_0.04)] p-8"
          >
            <Display
              as="p"
              size="5xl"
              weight="bold"
              color="accent"
              className="font-[family-name:var(--font-body)]"
            >
              <AnimatedValue
                active={active}
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
              />
            </Display>
            <Text size="lg" color="inverse" className="mt-4">
              {stat.label}
            </Text>
          </div>
        ))}
      </div>
    </section>
  );
}
