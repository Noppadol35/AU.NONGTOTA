"use client";

import React from "react";
import Image from "next/image";
import { CountUp, Reveal } from "@/components/ui/reveal";
import { BrandName } from "@/components/brand";
import { useLocale, useT } from "@/components/locale-provider";

const copy = {
    th: {
        headingPrefix: "เกี่ยวกับ",
        workshopAlt: "อู่ AU.NONGTOTA",
        mechanicAlt: "ช่างกำลังซ่อมเครื่องยนต์",
        rav4Alt: "Toyota RAV4",
        yearsBadge: "ปี",
        subheading: "พันธมิตรซ่อมรถ Toyota ที่คุณไว้วางใจ",
        p1: "เป็นเวลากว่าทศวรรษที่ อู่ น้อง.โตต้า เป็นอู่ซ่อมรถยนต์มืออาชีพที่เจ้าของรถ Toyota ไว้วางใจ ทีมช่างผู้ชำนาญของเรามีทั้งประสบการณ์และอุปกรณ์วินิจฉัยที่ทันสมัย เพื่อให้รถ Toyota ของคุณได้รับการดูแลอย่างดีที่สุด",
        p2: "เรายึดมั่นในราคาที่โปร่งใส งานซ่อมที่มีคุณภาพ และการสร้างความสัมพันธ์ที่ยั่งยืนกับลูกค้า ทุกงานซ่อมมีการรับประกันครอบคลุม เพื่อให้คุณมั่นใจทุกการเดินทาง",
        years: "ประสบการณ์",
        customers: "ลูกค้าที่พึงพอใจ",
        findUs: "ค้นหาอู่ของเรา",
        mapTitle: "แผนที่ AU.NONGTOTA บน Google Maps",
    },
    en: {
        headingPrefix: "About",
        workshopAlt: "AU.NONGTOTA Workshop",
        mechanicAlt: "Mechanic working on an engine",
        rav4Alt: "Toyota RAV4",
        yearsBadge: "Years",
        subheading: "Your trusted Toyota repair partner",
        p1: "For over a decade, AU.NONGTOTA has been the premier destination for Toyota owners seeking reliable, professional automotive repair services. Our team of certified technicians combines years of experience with the latest diagnostic equipment to ensure your Toyota receives the best possible care.",
        p2: "We believe in transparent pricing, quality workmanship, and building lasting relationships with our customers. Every repair comes with our comprehensive warranty, giving you peace of mind on the road.",
        years: "Years of experience",
        customers: "Happy customers",
        findUs: "Find our workshop",
        mapTitle: "AU.NONGTOTA workshop location on Google Maps",
    },
};

const unsplash = (id: string) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export default function AboutSection() {
    const t = useT(copy);
    const { locale } = useLocale();
    return (
        <section id="about" className="bg-background py-14 md:py-24 short:py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Reveal className="text-center mb-8 md:mb-12 short:mb-6">
                    <h2 className={`font-display text-3xl font-medium leading-snug text-foreground mb-4 md:text-4xl ${locale === "th" ? "" : "tracking-[-0.02em]"}`}>
                        {t.headingPrefix} <BrandName />
                    </h2>
                    <div className="section-divider mb-8" />
                </Reveal>

                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12 short:grid-cols-2 short:gap-8">
                    <Reveal>
                        <div className="relative sm:px-8 sm:pb-10 sm:pt-6 short:p-0">
                            <div className="relative h-64 overflow-hidden rounded-2xl border border-border sm:h-96 short:h-56">
                                <Image
                                    src="https://lh3.googleusercontent.com/p/AF1QipPmI7tU5eN50ZHSaG_nAx7z7oq-UDsYrwphazhl=s680-w680-h510-rw"
                                    alt={t.workshopAlt}
                                    fill
                                    sizes="(min-width: 1024px) 560px, 100vw"
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                            </div>

                            <div className="absolute -top-2 left-0 z-10 hidden h-32 w-32 sm:block short:hidden">
                                <div className="relative h-full w-full overflow-hidden rounded-xl border border-border">
                                    <Image
                                        src={unsplash("1619642751034-765dfdf7c58e")}
                                        alt={t.mechanicAlt}
                                        fill
                                        sizes="128px"
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            <div className="absolute -bottom-2 right-0 z-10 hidden h-36 w-48 sm:block short:hidden">
                                <div className="relative h-full w-full overflow-hidden rounded-xl border border-border">
                                    <Image
                                        src={unsplash("1617469767053-d3b523a0b982")}
                                        alt={t.rav4Alt}
                                        fill
                                        sizes="192px"
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            <div className="absolute bottom-4 left-4 z-20 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium tabular-nums text-foreground sm:bottom-14 sm:left-4 short:bottom-4">
                                <CountUp to={10} suffix="+" /> {t.yearsBadge}
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <h3 className="font-display text-2xl font-medium leading-snug text-foreground mb-4">
                            {t.subheading}
                        </h3>
                        <p className="text-muted-foreground mb-6">{t.p1}</p>
                        <p className="text-muted-foreground mb-6">{t.p2}</p>
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="rounded-lg border border-border bg-card p-4">
                                <div className="font-display text-2xl font-medium tabular-nums text-foreground">
                                    <CountUp to={10} suffix="+" />
                                </div>
                                <div className="text-sm text-muted-foreground">{t.years}</div>
                            </div>
                            <div className="rounded-lg border border-border bg-card p-4">
                                <div className="font-display text-2xl font-medium tabular-nums text-foreground">
                                    <CountUp to={1000} suffix="+" />
                                </div>
                                <div className="text-sm text-muted-foreground">{t.customers}</div>
                            </div>
                        </div>
                    </Reveal>
                </div>

                <Reveal className="mt-16">
                    <h3 className="font-display text-2xl font-medium leading-snug text-foreground mb-8 text-center">
                        {t.findUs}
                    </h3>
                    <div className="overflow-hidden rounded-2xl border border-border bg-card">
                        <iframe
                            title={t.mapTitle}
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3882.0365623836647!2d100.9786409!3d13.348001799999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d4a804fc24ad5%3A0xec69c18079823941!2z4Lit4Li54LmIIOC4meC5ieC4reC4hy4g4LmC4LiV4LiV4LmJ4Liy!5e0!3m2!1sen!2sth!4v1754822076157!5m2!1sen!2sth"
                            width="100%"
                            height="300"
                            style={{ border: 0 }}
                            className="block h-64 sm:h-[300px] short:h-52 [filter:grayscale(.3)_contrast(1.05)]"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
