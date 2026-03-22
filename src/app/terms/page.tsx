import type { Metadata } from "next";
import { Display } from "@/components/ui/Display";
import { Text } from "@/components/ui/Text";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <div className="bg-[var(--color-bg-base)] pt-32">
      <section className="section-space">
        <div className="shell max-w-3xl space-y-6">
          <Display as="h1" size="5xl">
            Terms of Use
          </Display>
          <Text>
            This site is intended to share information about Spark Learning &amp;
            Performance Solutions, its services, and its programs. By using the
            site, you agree to use the information responsibly and not misuse,
            reproduce, or distribute proprietary content without permission.
          </Text>
        </div>
      </section>
    </div>
  );
}
