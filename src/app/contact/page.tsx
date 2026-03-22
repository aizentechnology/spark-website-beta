import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="bg-[var(--color-bg-base)] pt-32">
      <section className="section-space">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Label>Contact</Label>
            <Display as="h1" size="6xl" className="mt-8">
              Let&apos;s design the right learning experience for your audience.
            </Display>
            <Text size="lg" className="mt-6 max-w-xl">
              Whether you&apos;re planning a corporate capability program, an
              employability initiative, or a Brain Gym intervention, we&apos;d love
              to hear what you&apos;re building.
            </Text>
          </div>

          <Card variant="elevated" padding="lg">
            <form className="grid gap-5">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm font-semibold">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="h-12 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] px-4 outline-none transition-spark focus:border-[var(--color-brand-accent)]"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="email" className="text-sm font-semibold">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="h-12 rounded-[var(--radius-lg)] border border-[var(--color-border-default)] px-4 outline-none transition-spark focus:border-[var(--color-brand-accent)]"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="message" className="text-sm font-semibold">
                  What are you looking for?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="rounded-[var(--radius-lg)] border border-[var(--color-border-default)] px-4 py-3 outline-none transition-spark focus:border-[var(--color-brand-accent)]"
                />
              </div>
              <Button type="submit" variant="secondary">
                Send Inquiry
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
