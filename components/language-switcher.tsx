"use client";

import { LazyMotion, domMax, m } from "motion/react";
import { useId } from "react";
import { cn } from "@/lib/utils";
import { locales, type Locale } from "@/lib/i18n";
import { useLocale } from "./locale-provider";

const LABEL: Record<Locale, string> = { th: "TH", en: "EN" };
const NAME: Record<Locale, string> = { th: "ภาษาไทย", en: "English" };

export function LanguageSwitcher({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const { locale, setLocale } = useLocale();
  const id = useId();

  return (
    <LazyMotion features={domMax}>
    <div
      role="group"
      aria-label="Language / ภาษา"
      className={cn(
        "relative inline-flex items-center rounded-full border border-border bg-card/60 p-0.5 backdrop-blur",
        className,
      )}
    >
      {locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            aria-pressed={active}
            aria-label={NAME[l]}
            lang={l}
            onClick={() => !active && setLocale(l)}
            className={cn(
              "relative inline-flex min-w-7 items-center justify-center rounded-full font-semibold tracking-wide transition-colors",
              size === "sm" ? "h-6 px-2 text-[11px]" : "h-8 px-3 text-xs",
              active
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active && (
              <m.span
                layoutId={`lang-pill-${id}`}
                className="absolute inset-0 rounded-full bg-primary-strong"
                transition={{ type: "spring", stiffness: 500, damping: 36 }}
              />
            )}
            <span className="relative">{LABEL[l]}</span>
          </button>
        );
      })}
    </div>
    </LazyMotion>
  );
}
