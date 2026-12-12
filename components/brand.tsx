'use client'

import { Car } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLocale } from '@/components/locale-provider'
import type { Locale } from '@/lib/i18n'

/** The shop's name per language. Thai keeps the owner's spelling, with a no-break space so อู่ never wraps away. */
export const BRAND_NAME: Record<Locale, string> = {
  en: 'AU.NONGTOTA',
  th: 'อู่ น้อง.โตต้า',
}

/**
 * The shop name as a heavy wordmark (Kanit 800 — the site's one deliberate weight exception).
 * Renders inline so it can sit inside headings; it swaps with the TH | EN switcher.
 */
export function BrandName({ className }: { className?: string }) {
  const { locale } = useLocale()
  return (
    <span
      className={cn(
        'font-brand font-extrabold whitespace-nowrap',
        locale === 'en' ? 'tracking-[-0.01em]' : 'tracking-normal',
        className
      )}
    >
      {BRAND_NAME[locale]}
    </span>
  )
}

/**
 * Logo lock-up: a flat red mark, the name big and heavy in the active language, and under it a short
 * red seam (the site's signature, echoing the seam on the hero slab) with the name in the other language.
 */
export function BrandLogo({
  size = 'md',
  compactOnShort = false,
  className,
}: {
  size?: 'md' | 'lg'
  /** In the header on a sideways phone (56px bar): smaller mark, name only. */
  compactOnShort?: boolean
  className?: string
}) {
  const { locale } = useLocale()
  const other: Locale = locale === 'th' ? 'en' : 'th'
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'flex shrink-0 items-center justify-center rounded-[10px] bg-primary-strong text-white',
          size === 'lg' ? 'h-12 w-12' : 'h-10 w-10',
          compactOnShort && 'short:h-8 short:w-8 short:rounded-lg'
        )}
      >
        <Car className={size === 'lg' ? 'h-6 w-6' : 'h-5 w-5'} strokeWidth={2} />
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <BrandName
          className={cn(
            'leading-none text-foreground',
            size === 'lg' ? 'text-[28px]' : 'text-[20px] sm:text-[24px]',
            compactOnShort && 'short:text-[20px]'
          )}
        />
        <span className={cn('flex items-center gap-2', compactOnShort && 'short:hidden')}>
          <span aria-hidden="true" className="h-[3px] w-5 shrink-0 rounded-full bg-primary" />
          <span lang={other} className="whitespace-nowrap text-xs leading-4 text-muted-foreground">
            {BRAND_NAME[other]}
          </span>
        </span>
      </span>
    </span>
  )
}
