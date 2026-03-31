import Link from "next/link";
import { Facebook, Linkedin, Sparkles, Twitter, Youtube } from "lucide-react";
import { Text } from "@/components/ui/Text";
import { navItems, serviceItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import styles from "./Footer.module.css";

function BrandMark() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3"
      aria-label="Spark Learning & Performance Solutions home"
    >
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgb(255_255_255_/_0.12)] bg-[rgb(255_255_255_/_0.04)] text-[var(--color-brand-accent)]">
        <Sparkles className="h-5 w-5" />
      </span>
      <span className="font-[family-name:var(--font-body)] text-[length:var(--text-lg)] font-extrabold tracking-[0.18em] text-[var(--color-text-inverse)]">
        SPARK
      </span>
    </Link>
  );
}

const socialLinks = [
  { href: "https://www.linkedin.com", label: "LinkedIn", icon: Linkedin },
  { href: "https://www.facebook.com", label: "Facebook", icon: Facebook },
  { href: "https://www.twitter.com", label: "Twitter", icon: Twitter },
  { href: "https://www.youtube.com", label: "YouTube", icon: Youtube },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--color-brand-primary)] text-[var(--color-text-inverse)]">
      <div className={cn(styles.footerGrid, "pointer-events-none absolute inset-0 opacity-40")} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgb(245_166_35_/_0.18),_transparent_35%)]" />

      <div className="shell relative section-space grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-6">
          <BrandMark />
          <Text color="muted" className="max-w-sm">
            Scientific precision meets human warmth for enterprises, institutions,
            and learners building future-ready capability.
          </Text>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="transition-spark inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgb(255_255_255_/_0.12)] bg-[rgb(255_255_255_/_0.04)] text-[var(--color-neutral-300)] hover:border-[var(--color-brand-accent)] hover:text-[var(--color-brand-accent)]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-accent)]">
            Services
          </div>
          <div className="grid gap-3">
            {serviceItems.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="transition-spark text-[length:var(--text-sm)] text-[var(--color-neutral-300)] hover:text-[var(--color-brand-accent)]"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-accent)]">
            Company
          </div>
          <div className="grid gap-3">
            {navItems
              .filter((item) => item.label !== "Home")
              .map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="transition-spark text-[length:var(--text-sm)] text-[var(--color-neutral-300)] hover:text-[var(--color-brand-accent)]"
                >
                  {item.label}
                </Link>
              ))}
          </div>
        </div>

        <div>
          <div className="mb-4 font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-accent)]">
            Contact
          </div>
          <div className="grid gap-3 text-[length:var(--text-sm)] text-[var(--color-neutral-300)]">
            <Text size="sm" color="inverse" className="max-w-xs !leading-relaxed">
              Spark Learning &amp; Performance Solutions
              <br />
              Chennai, Tamil Nadu, India
            </Text>
            <a
              href="tel:+919840000000"
              className="transition-spark hover:text-[var(--color-brand-accent)]"
            >
              +91 98400 00000
            </a>
            <a
              href="mailto:hello@sparklearning.in"
              className="transition-spark hover:text-[var(--color-brand-accent)]"
            >
              hello@sparklearning.in
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-[rgb(255_255_255_/_0.08)]">
        <div className="shell flex flex-col gap-4 py-6 text-[length:var(--text-sm)] text-[var(--color-neutral-400)] md:flex-row md:items-center md:justify-between">
          <Text size="sm" color="muted">
            © 2026 Spark Learning &amp; Performance Solutions. All rights reserved.
          </Text>
          <div className="flex flex-wrap gap-5">
            <Link href="/terms" className="transition-spark hover:text-[var(--color-brand-accent)]">
              Terms of Use
            </Link>
            <Link
              href="/privacy"
              className="transition-spark hover:text-[var(--color-brand-accent)]"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
