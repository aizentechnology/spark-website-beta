import type { Metadata } from "next";
import { BrainCircuit, Orbit, Sparkles, Target } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";

export const metadata: Metadata = {
  title: "Brain Gym",
};

const pillars = [
  {
    title: "Cognitive Readiness",
    description:
      "Activities that support focus, coordination, and learner readiness before high-engagement tasks.",
    icon: BrainCircuit,
  },
  {
    title: "Mind-Body Integration",
    description:
      "Movement-led sequences designed to help learners feel more grounded and mentally available.",
    icon: Orbit,
  },
  {
    title: "Retention Support",
    description:
      "Simple, repeatable routines that improve engagement and strengthen memory pathways in practice.",
    icon: Sparkles,
  },
  {
    title: "Performance Transfer",
    description:
      "Designed for real classrooms, coaching environments, and facilitator-led learning sessions.",
    icon: Target,
  },
];

export default function BrainGymPage() {
  return (
    <div className="bg-[var(--color-bg-base)] pt-32">
      <section className="section-space">
        <div className="shell max-w-5xl">
          <Label>Brain Gym</Label>
          <Display as="h1" size="6xl" font="display" className="mt-8">
            Neuroscience-backed learning experiences that help people think,
            feel, and perform better.
          </Display>
          <Text size="xl" className="mt-6 max-w-3xl">
            Spark&apos;s Brain Gym programs blend movement, cognition, and learner
            wellbeing to create experiences that are memorable, energising, and
            easier to apply in day-to-day learning contexts.
          </Text>
        </div>
      </section>

      <section className="section-space bg-[var(--color-bg-subtle)]">
        <div className="shell grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} variant="default" padding="lg" className="h-full">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-brand-accent-muted)] text-[var(--color-brand-secondary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <Display as="h2" size="xl" className="mt-6">
                  {pillar.title}
                </Display>
                <Text className="mt-3">{pillar.description}</Text>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
