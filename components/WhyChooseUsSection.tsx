'use client'

import React from 'react'
import Image from 'next/image'
import { Award, Shield, Clock, DollarSign } from 'lucide-react'
import { CountUp, Reveal, Stagger, StaggerItem } from '@/components/ui/reveal'
import { useT, useLocale } from '@/components/locale-provider'
import { BrandName } from '@/components/brand'

const copy = {
  th: {
    headingPrefix: 'ทำไมต้องเลือก',
    intro: 'ไว้วางใจให้ผู้เชี่ยวชาญที่ใส่ใจคุณภาพและความพึงพอใจของลูกค้าดูแลรถ Toyota ของคุณ',
    items: [
      { title: 'ช่างผู้ชำนาญการ', description: <>ประสบการณ์ด้านรถ Toyota กว่า <CountUp to={10} suffix="+" /> ปี</> },
      { title: 'อะไหล่แท้ Toyota', description: <>ใช้เฉพาะอะไหล่แท้ OEM</> },
      { title: 'รับประกันงานซ่อม', description: <>รับประกันครอบคลุมทุกงานซ่อม</> },
      { title: 'ราคาโปร่งใส', description: <>ไม่มีค่าใช้จ่ายแอบแฝง</> },
    ],
  },
  en: {
    headingPrefix: 'Why choose',
    intro: 'Trust your Toyota to experienced professionals who care about quality and customer satisfaction',
    items: [
      { title: 'Experienced technicians', description: <><CountUp to={10} suffix="+" /> years of Toyota expertise</> },
      { title: 'Genuine Toyota parts', description: <>Only authentic OEM components</> },
      { title: 'Work guarantee', description: <>Comprehensive warranty coverage</> },
      { title: 'Transparent pricing', description: <>No hidden fees or surprises</> },
    ],
  },
}

export default function WhyChooseUsSection() {
  const t = useT(copy)
  const { locale } = useLocale()
  const icons = [Award, Shield, Clock, DollarSign]

  return (
    <section className="relative overflow-hidden bg-background py-14 md:py-24 short:py-10">
      <Image
        aria-hidden="true"
        src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=1200&q=80"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-background/90" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 md:mb-16 short:mb-6 text-center">
          <h2
            className={`mb-4 font-display text-3xl md:text-4xl font-medium text-foreground ${locale === 'th' ? 'leading-snug' : 'tracking-[-0.02em]'}`}
          >
            {t.headingPrefix} <BrandName className="text-primary-text" />
          </h2>
          <div className="section-divider mb-8" />
          <p className="mx-auto max-w-2xl text-base md:text-lg text-muted-foreground">
            {t.intro}
          </p>
        </Reveal>

        <Stagger className="grid gap-3 sm:gap-6 md:grid-cols-2 lg:grid-cols-4 short:grid-cols-2 short:gap-3" stagger={0.05}>
          {t.items.map((item, i) => {
            const Icon = icons[i]
            return (
              <StaggerItem key={i} className="h-full">
                {/* Phones: a compact row (icon beside text). From md: the centred card. */}
                <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card/80 p-5 text-left md:block md:p-6 md:text-center">
                  <div className="shrink-0 md:mb-4 md:flex md:justify-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-border bg-surface text-muted-foreground">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-1 font-display text-lg font-medium leading-snug text-foreground md:mb-2 md:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-6 text-muted-foreground md:text-base">{item.description}</p>
                  </div>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
