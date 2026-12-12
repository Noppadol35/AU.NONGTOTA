'use client'

import React from 'react'
import Image from 'next/image'
import { Clock } from 'lucide-react'
import { useT, useLocale } from '@/components/locale-provider'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/reveal'

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`

const copy = {
  th: {
    heading: 'โปรโมชั่นพิเศษ',
    intro: 'รับข้อเสนอจำกัดเวลาของเรา และประหยัดกับบริการโตโยต้าคุณภาพ',
    limited: 'ข้อเสนอจำกัดเวลา',
    book: 'จองโปรโมชั่นเลย',
    promotions: [
      {
        title: 'ฟรีค่าแรงเปลี่ยนถ่ายน้ำมันเครื่อง',
        description: 'รับฟรีค่าแรงเปลี่ยนถ่ายน้ำมันเครื่อง เมื่อนำน้ำมันเครื่องมาเอง',
        discount: 'ฟรี',
      },
      {
        title: 'ลูกค้าใหม่ลด 10%',
        description: 'ลูกค้าใหม่ครั้งแรกรับส่วนลด 10% สำหรับบริการที่มีมูลค่าเกิน ฿2,000',
        discount: 'ลด 10%',
      },
    ],
  },
  en: {
    heading: 'Special promotions',
    intro: 'Take advantage of our limited-time offers and save on quality Toyota services',
    limited: 'Limited time offer',
    book: 'Book promotion now',
    promotions: [
      {
        title: 'Free oil change labor',
        description: 'Get free labor on oil changes when you bring your own oil',
        discount: 'Free',
      },
      {
        title: '10% off for new customers',
        description: 'First-time customers get 10% off any service over ฿2,000',
        discount: '10% off',
      },
    ],
  },
}

const promoImages = [
  img('1487754180451-c456f719a1fc'),
  img('1559416523-140ddc3d238c'),
]

export default function PromotionsSection() {
  const t = useT(copy)
  const { locale } = useLocale()
  const lead = locale === 'th' ? 'leading-snug' : 'tracking-[-0.02em]'
  return (
    <section id="promotions" className="py-14 md:py-24 short:py-10 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-10 md:mb-16 short:mb-6">
          <h2 className={`font-display text-3xl md:text-4xl font-medium text-foreground mb-4 ${lead}`}>
            {t.heading}
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">{t.intro}</p>
        </Reveal>

        <Stagger className="mb-8 grid gap-4 sm:gap-6 md:mb-12 md:grid-cols-2 short:grid-cols-2 short:mb-6">
          {t.promotions.map((promo, idx) => (
            <StaggerItem key={idx} className="h-full">
              <div className="relative h-full min-h-64 overflow-hidden rounded-2xl border border-border bg-background p-6 sm:min-h-72 sm:p-8 short:min-h-52 short:p-5">
                <Image
                  src={promoImages[idx]}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/75" />

                <div className="absolute top-4 right-4 z-10 rounded-md bg-white/10 px-3 py-1 text-sm font-medium text-white">
                  {promo.discount}
                </div>

                <div className="relative z-10 pt-10">
                  <h3 className={`font-display text-2xl font-medium text-white mb-3 ${lead}`}>
                    {promo.title}
                  </h3>
                  <p className="mb-6 text-white/90">{promo.description}</p>
                  <div className="flex items-center text-sm text-white/75">
                    <Clock className="w-4 h-4 mr-2" strokeWidth={1.75} aria-hidden="true" />
                    {t.limited}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="text-center">
          <a
            href="#contact"
            className="btn-primary px-6 py-3 rounded-lg font-medium text-base inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {t.book}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
