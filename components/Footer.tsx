'use client'

import React from 'react'
import { useT } from '@/components/locale-provider'
import { BrandLogo } from '@/components/brand'

const linkClass =
  'rounded-sm transition-colors duration-150 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring'

const copy = {
  th: {
    tagline: 'บริการซ่อมรถ Toyota แบบมืออาชีพ ราคายุติธรรม รับประกันคุณภาพ',
    quick: 'เมนู',
    services: 'บริการ',
    promotions: 'โปรโมชั่น',
    about: 'เกี่ยวกับเรา',
    contact: 'ติดต่อ',
    info: 'ติดต่อเรา',
    addr1: '91/38 หมู่3 ถนน สุขุมวิท ตำบล บ้านสวน',
    addr2: 'อำเภอ เมืองชลบุรี จังหวัดชลบุรี 20000',
    phone: 'โทรศัพท์',
    email: 'อีเมล',
    rights: 'สงวนลิขสิทธิ์',
    brand: 'บริการซ่อมรถ โตโยต้าและทุกยี่ห้อ',
  },
  en: {
    tagline: 'Professional Toyota repair services with fair prices and guaranteed quality',
    quick: 'Menu',
    services: 'Services',
    promotions: 'Promotions',
    about: 'About us',
    contact: 'Contact',
    info: 'Contact',
    addr1: '91/38 Moo 3, Sukhumvit Rd., Ban Suan,',
    addr2: 'Mueang Chonburi, Chonburi 20000',
    phone: 'Phone',
    email: 'Email',
    rights: 'All rights reserved',
    brand: 'Professional TOYOTA & ALL BRAND Repair Services',
  },
}

export default function Footer() {
  const t = useT(copy)
  return (
    <footer className="border-t border-border bg-card py-12 text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.4fr]">
          <div className="flex flex-col gap-4">
            <BrandLogo size="lg" />
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">{t.tagline}</p>
          </div>
          <nav aria-label={t.quick}>
            <h2 className="mb-4 text-sm font-medium text-foreground">{t.quick}</h2>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><a href="#services" className={linkClass}>{t.services}</a></li>
              <li><a href="#promotions" className={linkClass}>{t.promotions}</a></li>
              <li><a href="#about" className={linkClass}>{t.about}</a></li>
              <li><a href="#contact" className={linkClass}>{t.contact}</a></li>
            </ul>
          </nav>
          <div>
            <h2 className="mb-4 text-sm font-medium text-foreground">{t.info}</h2>
            <div className="flex flex-col gap-2 text-sm leading-6 text-muted-foreground">
              <p>
                {t.addr1}
                <br />
                {t.addr2}
              </p>
              <p>
                {t.phone}{' '}
                <a href="tel:0892472518" className={`${linkClass} tabular-nums text-foreground`}>
                  089-247-2518
                </a>
              </p>
              <p>
                {t.email}{' '}
                <a href="mailto:nongtota.mechanic@gmail.com" className={`${linkClass} break-all text-foreground`}>
                  nongtota.mechanic@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-1 border-t border-border pt-6 text-xs leading-5 text-muted-foreground sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} AU.NONGTOTA. {t.rights}</p>
          <p>{t.brand}</p>
        </div>
      </div>
    </footer>
  )
}
