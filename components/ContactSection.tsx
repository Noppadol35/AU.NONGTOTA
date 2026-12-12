"use client";

import React from "react";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { useLocale, useT } from "@/components/locale-provider";

const copy = {
  th: {
    title: "ติดต่อเรา",
    intro:
      "พร้อมดูแลรถ Toyota ของคุณแล้วหรือยัง? ติดต่อเราวันนี้เพื่อรับบริการซ่อมรถอย่างมืออาชีพ",
    infoHeading: "ข้อมูลติดต่อ",
    phone: "โทรศัพท์",
    email: "อีเมล",
    address: "ที่อยู่",
    addressText:
      "91/38 หมู่3 ถนน สุขุมวิท ตำบล บ้านสวน อำเภอ เมืองชลบุรี จังหวัดชลบุรี 20000",
    follow: "ติดตามเรา",
    callNow: "โทรเลย",
    addLine: "แอด LINE",
    mapTitle: "แผนที่ร้าน AU.NONGTOTA",
  },
  en: {
    title: "Get in touch",
    intro:
      "Ready to service your Toyota? Contact us today for professional repair services.",
    infoHeading: "Contact information",
    phone: "Phone",
    email: "Email",
    address: "Address",
    addressText:
      "91/38 Moo 3, Sukhumvit Rd., Ban Suan, Mueang Chonburi, Chonburi 20000",
    follow: "Follow us",
    callNow: "Call now",
    addLine: "Add LINE",
    mapTitle: "AU.NONGTOTA location map",
  },
}

const SOCIALS = [
  {
    name: "Facebook",
    icon: Facebook,
    href: "https://www.facebook.com/NongMechanic/",
    external: true,
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/nongtota.mechanic/",
    external: true,
  },
  {
    name: "YouTube",
    icon: Youtube,
    href: "https://www.youtube.com/@nongtota.mechanic",
    external: true,
  },
  {
    name: "LINE",
    icon: MessageCircle,
    href: "#",
    external: false,
  },
];

export default function ContactSection() {
  const t = useT(copy);
  const { locale } = useLocale();
  const CONTACTS = [
    {
      icon: Phone,
      label: t.phone,
      text: "089-247-2518",
      href: "tel:0892472518",
      external: false,
    },
    {
      icon: Mail,
      label: t.email,
      text: "nongtota.mechanic@gmail.com",
      href: "mailto:nongtota.mechanic@gmail.com",
      external: false,
    },
    {
      icon: MapPin,
      label: t.address,
      text: t.addressText,
      href: "https://maps.app.goo.gl/nR19gcYPqTNTmsj78",
      external: true,
    },
  ];
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-background py-14 md:py-24 short:py-10"
    >
      {/* Background texture */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1200&q=80"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-0 dark:opacity-[0.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 md:mb-12 short:mb-6 text-center">
          <h2 className={`font-display text-3xl font-medium leading-snug text-foreground md:text-4xl ${locale === "th" ? "" : "tracking-[-0.02em]"}`}>
            {t.title}
          </h2>
          <div className="section-divider my-6" />
          <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
            {t.intro}
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 short:grid-cols-2 short:gap-6">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="mb-6 font-display text-2xl font-medium text-foreground">
                {t.infoHeading}
              </h3>
              <Stagger className="space-y-4" stagger={0.12}>
                {CONTACTS.map(({ icon: Icon, label, text, href, external }) => (
                  <StaggerItem key={href}>
                    <a
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface text-muted-foreground">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-muted-foreground">
                          {label}
                        </span>
                        <span className="block break-words text-foreground">
                          {text}
                        </span>
                      </span>
                    </a>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            <Reveal delay={0.1}>
              <h4 className="mb-4 font-display text-xl font-medium text-foreground">
                {t.follow}
              </h4>
              <div className="flex gap-3">
                {SOCIALS.map(({ name, icon: Icon, href, external }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-border bg-surface text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2} className="flex flex-wrap gap-4">
              <a
                href="tel:0892472518"
                className="btn-primary inline-flex h-12 items-center rounded-lg px-6 font-medium text-primary-foreground"
              >
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                {t.callNow}
              </a>
              <a
                href="#"
                className="inline-flex h-12 items-center rounded-lg bg-[#06c755] px-6 font-medium text-black transition-colors duration-150 hover:bg-[#05a847] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                {t.addLine}
              </a>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={0.05}>
            <div className="h-64 overflow-hidden rounded-2xl border border-border bg-card sm:h-80 lg:h-full lg:min-h-[28rem] short:h-56">
              <iframe
                title={t.mapTitle}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3882.0365623836647!2d100.9786409!3d13.348001799999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d4a804fc24ad5%3A0xec69c18079823941!2z4Lit4Li54LmIIOC4meC5ieC4reC4hy4g4LmC4LiV4LiV4LmJ4Liy!5e0!3m2!1sen!2sth!4v1754822076157!5m2!1sen!2sth"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
