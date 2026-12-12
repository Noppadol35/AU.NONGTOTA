"use client";

import React from "react";
import Image from "next/image";
import { Wrench, Cog, Settings, Zap } from "lucide-react";
import { useT, useLocale } from "@/components/locale-provider";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

const img = (id: string) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

const copy = {
    th: {
        heading: "บริการซ่อมรถโตโยต้าของเรา",
        intro:
            "บริการซ่อมและบำรุงรักษารถโตโยต้าทุกรุ่น โดยช่างผู้ชำนาญและอะไหล่แท้",
        services: [
            {
                title: "ซ่อมเครื่องยนต์",
                description:
                    "ตรวจวิเคราะห์ ซ่อม และยกเครื่องยนต์อย่างครบวงจรสำหรับรถโตโยต้าทุกรุ่น",
            },
            {
                title: "ซ่อมช่วงล่างรถยนต์",
                description:
                    "บริการซ่อมช่วงล่างรถยนต์โดยช่างมืออาชีพ เพื่อคืนสภาพรถโตโยต้าของคุณ",
            },
            {
                title: "บำรุงรักษาและตรวจเช็กสภาพ",
                description:
                    "บำรุงรักษาตามระยะ เปลี่ยนถ่ายน้ำมันเครื่อง และตรวจเช็กสภาพรถอย่างครบถ้วน",
            },
            {
                title: "ระบบไฟฟ้าและอิเล็กทรอนิกส์",
                description:
                    "ตรวจวิเคราะห์และซ่อมระบบไฟฟ้าขั้นสูงสำหรับระบบของรถโตโยต้ารุ่นใหม่",
            },
        ],
    },
    en: {
        heading: "Our Toyota repair services",
        intro:
            "Comprehensive repair and maintenance services for all Toyota models with expert technicians and genuine parts",
        services: [
            {
                title: "Engine repair",
                description:
                    "Complete engine diagnostics, repair, and rebuilding services for all Toyota models.",
            },
            {
                title: "Car suspension repair",
                description:
                    "Professional car suspension repair services to restore your Toyota.",
            },
            {
                title: "Maintenance and check-up",
                description:
                    "Regular maintenance, oil changes, and comprehensive vehicle inspections.",
            },
            {
                title: "Electrical and electronics",
                description:
                    "Advanced electrical diagnostics and repair for modern Toyota systems.",
            },
        ],
    },
}

const serviceMeta = [
    { Icon: Wrench, image: img("1486262715619-67b85e0b08d3") },
    { Icon: Cog, image: img("1599256872237-5dcc0fbe9668") },
    { Icon: Settings, image: img("1487754180451-c456f719a1fc") },
    { Icon: Zap, image: img("1625047509248-ec889cbff17f") },
]

export default function ServicesSection() {
    const t = useT(copy);
    const { locale } = useLocale();
    return (
        <section id="services" className="py-14 md:py-24 short:py-10 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Reveal className="text-center mb-10 md:mb-16 short:mb-6">
                    <h2
                        className={`font-display text-3xl md:text-4xl font-medium text-foreground mb-4 ${locale === "th" ? "leading-snug" : "tracking-[-0.02em]"}`}
                    >
                        {t.heading}
                    </h2>
                    <div className="section-divider mb-8" />
                    <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                        {t.intro}
                    </p>
                </Reveal>

                <Stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {t.services.map(({ title, description }, idx) => {
                        const { Icon, image } = serviceMeta[idx];
                        return (
                            <StaggerItem key={idx} className="h-full">
                                <article className="h-full overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-150 hover:bg-surface">
                                    <div className="relative h-40 overflow-hidden sm:h-48 short:h-32">
                                        <Image
                                            src={image}
                                            alt={title}
                                            fill
                                            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[10px] border border-border bg-surface text-muted-foreground">
                                            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                                        </div>
                                        <h3 className="font-display text-xl font-medium leading-snug text-foreground">
                                            {title}
                                        </h3>
                                        <p className="mt-3 text-base text-muted-foreground">{description}</p>
                                    </div>
                                </article>
                            </StaggerItem>
                        );
                    })}
                </Stagger>
            </div>
        </section>
    );
}
