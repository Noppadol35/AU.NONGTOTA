'use client'

import React, { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { cn } from '@/lib/utils'
import { useT } from '@/components/locale-provider'
import { LanguageSwitcher } from '@/components/language-switcher'
import { BrandLogo } from '@/components/brand'

const NAV_IDS = ['home', 'services', 'promotions', 'reviews', 'about', 'contact'] as const

const copy = {
  th: {
    nav: {
      home: 'หน้าแรก',
      services: 'บริการ',
      promotions: 'โปรโมชั่น',
      reviews: 'รีวิว',
      about: 'เกี่ยวกับเรา',
      contact: 'ติดต่อ',
    },
    logoLabel: 'AU.NONGTOTA - หน้าแรก',
    navMain: 'เมนูหลัก',
    navMobile: 'เมนูมือถือ',
    callNow: 'โทรเลย',
    openMenu: 'เปิดเมนู',
    closeMenu: 'ปิดเมนู',
    language: 'ภาษา',
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      promotions: 'Promotions',
      reviews: 'Reviews',
      about: 'About us',
      contact: 'Contact',
    },
    logoLabel: 'AU.NONGTOTA - Home',
    navMain: 'Main',
    navMobile: 'Mobile',
    callNow: 'Call now',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
}

const NAV_ITEMS = NAV_IDS.map((id) => ({ id }))

const PHONE_HREF = 'tel:0892472518'
const PHONE_TEXT = '089-247-2518'
const MENU_ID = 'mobile-menu'

export default function Header() {
  const t = useT(copy)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [active, setActive] = useState<string>('home')

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section highlight
  useEffect(() => {
    const els = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (els.length === 0 || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Escape closes menu + body scroll lock
  useEffect(() => {
    if (!isMenuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    // Menu + toggle are lg:hidden; close (and unlock scroll) if viewport widens past lg.
    const mql = window.matchMedia('(min-width: 64rem)')
    const onWide = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMenuOpen(false)
    }
    if (mql.matches) setIsMenuOpen(false)
    mql.addEventListener('change', onWide)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      mql.removeEventListener('change', onWide)
      document.body.style.overflow = prev
    }
  }, [isMenuOpen])

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 h-(--site-header-h) border-b transition-[background-color,border-color] duration-300 ease-out-quint',
        isScrolled
          ? 'sticky-nav'
          : 'border-transparent bg-background/60 backdrop-blur'
      )}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8">
        <div className="flex h-full items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            aria-label={t.logoLabel}
            className="min-w-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrandLogo compactOnShort />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label={t.navMain} className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={cn(
                  'group relative flex flex-col items-center py-1 leading-tight transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm',
                  active === item.id
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground focus-visible:text-foreground'
                )}
              >
                <span className="text-sm font-medium">{t.nav[item.id]}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-1 left-0 h-0.5 w-full origin-left rounded-full bg-primary transition-transform duration-300 ease-out-quint',
                    active === item.id ? 'scale-x-100' : 'scale-x-0'
                  )}
                />
              </a>
            ))}
          </nav>

          {/* Language + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher size="sm" />
            <a
              href={PHONE_HREF}
              aria-label={`${t.callNow} ${PHONE_TEXT}`}
              className="btn-primary flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="tabular-nums">{PHONE_TEXT}</span>
            </a>
          </div>

          {/* Mobile: language + menu button */}
          <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher size="sm" />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls={MENU_ID}
          >
            {isMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <m.div
            id={MENU_ID}
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden absolute inset-x-0 top-full max-h-[calc(100dvh-var(--site-header-h))] overflow-y-auto border-y border-border bg-background/95 backdrop-blur"
          >
            <nav
              aria-label={t.navMobile}
              className="flex flex-col gap-1 px-4 py-4 sm:px-6 short:grid short:grid-cols-3 short:gap-x-2 short:py-3"
            >
              {NAV_ITEMS.map((item, i) => (
                <m.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 + i * 0.03, duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={cn(
                    'flex h-11 items-center rounded-lg px-3 transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active === item.id ? 'bg-surface text-foreground' : 'text-muted-foreground'
                  )}
                >
                  <span className="font-medium">{t.nav[item.id]}</span>
                </m.a>
              ))}
              <m.a
                href={PHONE_HREF}
                onClick={() => setIsMenuOpen(false)}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 + NAV_ITEMS.length * 0.03, duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="btn-primary mt-2 flex h-11 w-fit items-center gap-2 rounded-lg px-5 font-medium short:col-span-3"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                {t.callNow} {PHONE_TEXT}
              </m.a>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-border px-3 pt-4 short:hidden">
                <span className="text-sm text-muted-foreground">{t.language}</span>
                <LanguageSwitcher size="md" />
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
