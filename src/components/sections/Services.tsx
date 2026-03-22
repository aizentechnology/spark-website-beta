import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";
import { serviceItems } from "@/lib/site-data";

export function Services() {
  return (
    <section className="section-space bg-[var(--color-bg-base)]">
      <div className="shell">
        <Label>What We Do</Label>
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Display as="h2" size="5xl" balance>
              End-to-End Learning Solutions
            </Display>
            <Text size="lg" className="mt-4 max-w-2xl">
              From workforce capability building to neuroscience-backed learner
              development, Spark designs programs that are elegant in experience
              and rigorous in outcomes.
            </Text>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-semibold text-[var(--color-text-link)] transition-spark hover:text-[var(--color-brand-accent)]"
          >
            See all services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {serviceItems.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.id}
                variant="elevated"
                padding="lg"
                hover
                className="group flex h-full flex-col justify-between"
              >
                <div>
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--color-brand-accent-muted)] text-[var(--color-brand-secondary)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <Display as="h3" size="2xl" className="mt-8">
                    {service.shortTitle}
                  </Display>
                  <Text size="base" className="mt-3 max-w-[32rem]">
                    {service.description}
                  </Text>
                </div>

                <Link
                  href={`/services#${service.id}`}
                  className="mt-8 inline-flex items-center gap-2 font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-semibold text-[var(--color-text-link)] transition-spark group-hover:text-[var(--color-brand-accent)]"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
