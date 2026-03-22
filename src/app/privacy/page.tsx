import type { Metadata } from "next";
import { Display } from "@/components/ui/Display";
import { Text } from "@/components/ui/Text";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[var(--color-bg-base)] pt-32">
      <section className="section-space">
        <div className="shell max-w-3xl space-y-6">
          <Display as="h1" size="5xl">
            Privacy Policy
          </Display>
          <Text>
            Spark Learning &amp; Performance Solutions respects your privacy. Any
            information submitted through this site is used only to respond to
            enquiries, improve service delivery, and support ongoing client
            communication in line with applicable data-protection expectations.
          </Text>
        </div>
      </section>
    </div>
  );
}
