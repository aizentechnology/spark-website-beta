import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";
import { approachItems } from "@/lib/site-data";

export function Approach() {
  return (
    <section className="section-space bg-[var(--color-bg-base)]">
      <div className="shell">
        <Label>Our Approach</Label>
        <div className="mt-6 max-w-3xl">
          <Display as="h2" size="5xl" balance>
            Blended Learning. Measurable Impact.
          </Display>
          <Text size="lg" className="mt-4">
            Spark combines diagnostic thinking, high-touch facilitation, and
            continuous measurement so every intervention feels strategic, not
            generic.
          </Text>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-[2rem] right-[2rem] top-7 hidden h-px bg-[var(--color-border-default)] lg:block" />
          <div className="grid gap-6 lg:grid-cols-4">
            {approachItems.map((item) => (
              <article
                key={item.step}
                className="relative rounded-[var(--radius-2xl)] border border-[var(--color-border-default)] bg-[var(--color-neutral-0)] p-6 shadow-[var(--shadow-sm)]"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-brand-accent-muted)] font-[family-name:var(--font-body)] text-[length:var(--text-lg)] font-bold text-[var(--color-brand-secondary)]">
                  {item.step}
                </div>
                <Display as="h3" size="2xl" className="mt-6">
                  {item.title}
                </Display>
                <Text className="mt-3">{item.description}</Text>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
