import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";
import { approachItems, serviceItems } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <div className="bg-[var(--color-bg-base)] pt-32">
      <section className="section-space">
        <div className="shell max-w-5xl">
          <Label>Services</Label>
          <Display as="h1" size="6xl" className="mt-8">
            Learning solutions designed around modern performance challenges.
          </Display>
          <Text size="xl" className="mt-6 max-w-3xl">
            Spark combines strategy, facilitation, and measurement to help
            businesses, institutions, and learners move from knowledge transfer
            to visible capability growth.
          </Text>
        </div>
      </section>

      <section className="pb-[var(--space-section)]">
        <div className="shell grid gap-6">
          {serviceItems.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.id}
                id={service.id}
                variant="elevated"
                padding="lg"
                className="grid gap-6 lg:grid-cols-[auto_1fr_auto]"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-brand-accent-muted)] text-[var(--color-brand-secondary)]">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <Display as="h2" size="3xl">
                    {service.title}
                  </Display>
                  <Text size="lg" className="mt-4 max-w-3xl">
                    {service.description} Every engagement is calibrated to
                    learner maturity, business context, and the outcomes your
                    stakeholders actually care about.
                  </Text>
                </div>
                <div className="flex items-start">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-default)] px-4 py-2 font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-semibold text-[var(--color-text-link)] transition-spark hover:border-[var(--color-brand-accent)] hover:text-[var(--color-brand-accent)]"
                  >
                    Talk to us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="section-space bg-[var(--color-bg-subtle)]">
        <div className="shell">
          <Label>Delivery Model</Label>
          <Display as="h2" size="5xl" className="mt-6">
            Strategy to impact in four steps.
          </Display>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {approachItems.map((item) => (
              <Card key={item.step} variant="default" padding="lg">
                <div className="text-[length:var(--text-sm)] font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-accent)]">
                  Step {item.step}
                </div>
                <Display as="h3" size="2xl" className="mt-4">
                  {item.title}
                </Display>
                <Text className="mt-3">{item.description}</Text>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
