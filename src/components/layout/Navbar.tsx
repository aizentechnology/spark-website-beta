"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";
import { navItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import styles from "./Navbar.module.css";

const mobileDelayClasses = [
  "delay-75",
  "delay-100",
  "delay-150",
  "delay-200",
  "delay-300",
  "delay-500",
];

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 focus-visible:outline-none"
      aria-label="Spark Learning & Performance Solutions home"
    >
      <span
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgb(255_255_255_/_0.12)] bg-[rgb(255_255_255_/_0.06)]",
          !inverse &&
            "border-[var(--color-border-default)] bg-[var(--color-brand-accent-muted)]",
        )}
      >
        <Sparkles
          className={cn(
            "h-4 w-4",
            inverse
              ? "text-[var(--color-brand-accent)]"
              : "text-[var(--color-brand-secondary)]",
          )}
        />
      </span>
      <span className="font-[family-name:var(--font-body)] text-[length:var(--text-lg)] font-extrabold tracking-[0.18em] text-current">
        SPARK
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isTransparent = pathname === "/" && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[var(--z-sticky)] transition-spark",
          isTransparent
            ? "bg-transparent"
            : "border-b border-[var(--color-border-default)] bg-[rgb(255_255_255_/_0.86)] backdrop-blur-md",
        )}
      >
        <nav className="shell flex h-20 items-center justify-between gap-6">
          <div className={cn(isTransparent ? "text-[var(--color-text-primary)]" : "")}>
            <BrandMark inverse={false} />
          </div>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length);
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setActiveDropdown(item.label)}
                  onMouseLeave={() => hasDropdown && setActiveDropdown(null)}
                >
                  {hasDropdown ? (
                    <button
                      type="button"
                      className={cn(
                        styles.navLinkUnderline,
                        "inline-flex items-center gap-1 font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-medium transition-spark",
                        isTransparent
                          ? "text-[var(--color-text-primary)]"
                          : "text-[var(--color-text-primary)]",
                      )}
                      aria-expanded={activeDropdown === item.label}
                      onClick={() =>
                        setActiveDropdown((current) =>
                          current === item.label ? null : item.label,
                        )
                      }
                      data-active={isActive || activeDropdown === item.label}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-300",
                          activeDropdown === item.label && "rotate-180",
                        )}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        styles.navLinkUnderline,
                        "font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-medium transition-spark",
                        isTransparent
                          ? "text-[var(--color-text-primary)]"
                          : "text-[var(--color-text-primary)]",
                      )}
                      data-active={isActive}
                    >
                      {item.label}
                    </Link>
                  )}

                  {hasDropdown ? (
                    <div
                      className={cn(
                        "pointer-events-none absolute left-1/2 top-full z-[var(--z-dropdown)] mt-4 w-[24rem] -translate-x-1/2 pt-2 opacity-0 transition-spark",
                        activeDropdown === item.label &&
                          "pointer-events-auto opacity-100",
                      )}
                    >
                      <Card
                        variant="default"
                        padding="sm"
                        className="grid gap-2 border-[rgb(10_22_40_/_0.08)] bg-[rgb(255_255_255_/_0.96)] backdrop-blur-xl"
                      >
                        {item.dropdown?.map((entry) => (
                          <Link
                            key={entry.label}
                            href={entry.href}
                            className="group rounded-[var(--radius-xl)] px-4 py-4 transition-spark hover:bg-[var(--color-bg-subtle)]"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <span className="font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-semibold text-[var(--color-text-primary)]">
                                {entry.label}
                              </span>
                              <ArrowRight className="h-4 w-4 text-[var(--color-brand-accent)] transition-transform duration-300 group-hover:translate-x-1" />
                            </div>
                            <Text size="sm" className="mt-2">
                              {entry.description}
                            </Text>
                          </Link>
                        ))}
                      </Card>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Button asChild variant="primary">
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          <button
            type="button"
            className={cn(
              "inline-flex h-12 w-12 items-center justify-center rounded-full border transition-spark lg:hidden",
              isTransparent
                ? "border-[rgb(10_22_40_/_0.08)] bg-[rgb(255_255_255_/_0.72)] text-[var(--color-text-primary)]"
                : "border-[var(--color-border-default)] bg-[var(--color-neutral-0)] text-[var(--color-text-primary)]",
            )}
            onClick={() => setMobileOpen((current) => !current)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[var(--z-overlay)] bg-[rgb(10_22_40_/_0.88)] px-4 pt-24 backdrop-blur-xl transition-spark lg:hidden",
          mobileOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0",
        )}
      >
        <div className="shell h-full overflow-y-auto pb-10">
          <Card
            variant="dark"
            padding="lg"
            className="border-[rgb(255_255_255_/_0.08)] bg-[rgb(10_22_40_/_0.76)]"
          >
            <div className="space-y-4">
              {navItems.map((item, index) => (
                <div
                  key={item.label}
                  className={cn(
                    "transition-spark border-b border-[rgb(255_255_255_/_0.08)] pb-4 last:border-b-0 last:pb-0",
                    mobileDelayClasses[index],
                    mobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0",
                  )}
                >
                  <Link
                    href={item.href}
                    className="flex items-center justify-between font-[family-name:var(--font-body)] text-[length:var(--text-xl)] font-semibold text-[var(--color-text-inverse)]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-5 w-5 text-[var(--color-brand-accent)]" />
                  </Link>
                  {item.dropdown?.length ? (
                    <div className="mt-4 grid gap-3">
                      {item.dropdown.map((entry) => (
                        <Link
                          key={entry.label}
                          href={entry.href}
                          className="rounded-[var(--radius-xl)] border border-[rgb(255_255_255_/_0.08)] bg-[rgb(255_255_255_/_0.03)] px-4 py-4"
                        >
                          <div className="font-[family-name:var(--font-body)] text-[length:var(--text-sm)] font-semibold text-[var(--color-text-inverse)]">
                            {entry.label}
                          </div>
                          <Text size="sm" color="muted" className="mt-1">
                            {entry.description}
                          </Text>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button asChild variant="primary" className="w-full">
                <Link href="/contact">Get Started</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
