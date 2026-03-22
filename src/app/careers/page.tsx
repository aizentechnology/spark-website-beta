import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Display } from "@/components/ui/Display";
import { Label } from "@/components/ui/Label";
import { Text } from "@/components/ui/Text";

export const metadata: Metadata = {
  title: "Careers",
};

const roles = [
  "Learning Experience Designer",
  "Corporate Trainer",
  "Program Operations Lead",
];

export default function CareersPage() {
  return (
    <div className="bg-[var(--color-bg-base)] pt-32">
      <section className="section-space">
        <div className="shell max-w-5xl">
          <Label>Careers</Label>
          <Display as="h1" size="6xl" className="mt-8">
            Join a team shaping how people learn, grow, and perform.
          </Display>
          <Text size="xl" className="mt-6 max-w-3xl">
            We&apos;re building an environment for facilitators, designers, and
            operators who care about learning quality and real-world impact in
            equal measure.
          </Text>
        </div>
      </section>

      <section className="section-space bg-[var(--color-bg-subtle)]">
        <div className="shell grid gap-6 xl:grid-cols-3">
          {roles.map((role) => (
            <Card key={role} variant="default" padding="lg">
              <Badge variant="info">Now Hiring</Badge>
              <Display as="h2" size="2xl" className="mt-6">
                {role}
              </Display>
              <Text className="mt-3">
                Work with a collaborative team focused on premium facilitation,
                thoughtful design, and measurable learner outcomes.
              </Text>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
