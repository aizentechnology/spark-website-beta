import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";
import { capabilityPillars, trustSignals } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--color-bg-base)]">
      <section className="bg-[var(--color-brand-primary)] pt-32 text-[var(--color-text-inverse)]">
        <div className="shell section-space">
          <Label variant="inverse">About Spark</Label>
          <Display
            as="h1"
            size="6xl"
            font="display"
            color="inverse"
            className="mt-8 max-w-4xl"
          >
            Learning experiences built for capability, confidence, and measurable performance.
          </Display>
          <Text size="xl" color="muted" className="mt-6 max-w-2xl text-[var(--color-neutral-300)]">
            Spark Learning &amp; Performance Solutions partners with enterprises,
            educators, and future-ready learners to turn learning into progress
            people can feel and leaders can track.
          </Text>
        </div>
      </section>

      <section id="story" className="section-space">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Label>Our Story</Label>
            <Display as="h2" size="5xl" className="mt-6">
              Chennai-rooted. Globally relevant.
            </Display>
          </div>
          <div className="space-y-5">
            <Text size="lg">
              Spark was founded on a simple belief: learning should not end at
              inspiration. It should change behaviour, improve confidence, and
              create durable performance.
            </Text>
            <Text size="lg">
              That belief now shapes programs across corporate training,
              educational skilling, vocational coaching, and Brain Gym
              interventions grounded in neuroscience and learner wellbeing.
            </Text>
          </div>
        </div>
      </section>

      <section id="approach" className="section-space bg-[var(--color-bg-subtle)]">
        <div className="shell">
          <Label>Learning Philosophy</Label>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {capabilityPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card key={pillar.title} variant="default" padding="lg" className="h-full">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-brand-accent-muted)] text-[var(--color-brand-secondary)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Display as="h3" size="xl" className="mt-6">
                    {pillar.title}
                  </Display>
                  <Text className="mt-3">{pillar.description}</Text>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="impact" className="section-space">
        <div className="shell grid gap-6 lg:grid-cols-2">
          {trustSignals.map((signal) => {
            const Icon = signal.icon;
            return (
              <Card key={signal.title} variant="outlined" padding="lg">
                <Badge variant="accent">Impact Lens</Badge>
                <div className="mt-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-brand-primary)] text-[var(--color-brand-accent)]">
                  <Icon className="h-5 w-5" />
                </div>
                <Display as="h3" size="2xl" className="mt-6">
                  {signal.title}
                </Display>
                <Text className="mt-3">{signal.description}</Text>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
