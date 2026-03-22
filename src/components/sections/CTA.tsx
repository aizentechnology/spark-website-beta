import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Display } from "@/components/ui/Display";
import { Text } from "@/components/ui/Text";

export function CTA() {
  return (
    <section className="section-space bg-[var(--color-bg-base)]">
      <div className="shell">
        <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,_#3B82F6,_#1D4ED8)] px-6 py-14 shadow-[var(--shadow-xl)] sm:px-10 lg:px-16">
          <div className="mx-auto max-w-3xl text-center">
            <Display as="h2" size="5xl" balance className="text-[var(--color-brand-primary)]">
              Ready to Transform Your Workforce?
            </Display>
            <Text
              size="lg"
              color="primary"
              className="mx-auto mt-4 max-w-2xl text-[var(--color-brand-primary)]"
            >
              Build a tailored learning journey with Spark for your teams,
              institutions, or learner communities.
            </Text>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="!bg-[var(--color-neutral-0)] !text-[var(--color-brand-primary)] hover:!bg-[var(--color-neutral-100)]"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                <Link href="/contact">Talk to Our Team</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="!border-[var(--color-neutral-0)] !text-[var(--color-neutral-0)] hover:!bg-[rgb(255_255_255_/_0.12)]"
              >
                <Link href="/services">Explore Solutions</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
