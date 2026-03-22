import { Quote } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";
import { testimonialItems } from "@/lib/site-data";

export function Testimonials() {
  return (
    <section className="section-space bg-[var(--color-bg-subtle)]">
      <div className="shell">
        <Label>Client Voices</Label>
        <div className="mt-6 max-w-3xl">
          <Display as="h2" size="5xl" balance>
            Trusted to elevate learning where outcomes matter most
          </Display>
        </div>

        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {testimonialItems.map((item) => (
            <Card key={item.name} variant="default" padding="lg" className="h-full">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-brand-accent-muted)] text-[var(--color-brand-secondary)]">
                <Quote className="h-5 w-5" />
              </div>
              <Text as="blockquote" size="lg" className="mt-6">
                “{item.quote}”
              </Text>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-[linear-gradient(135deg,_var(--color-brand-accent),_var(--color-brand-tertiary))]" />
                <div>
                  <Display as="h3" size="xl" className="font-semibold">
                    {item.name}
                  </Display>
                  <Text size="sm">
                    {item.role}
                    <br />
                    {item.company}
                  </Text>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
