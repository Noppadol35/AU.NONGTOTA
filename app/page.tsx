'use client'

import React from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import Header from '@/components/Header'
import { SyntraHero } from '@/components/ui/syntra-hero'
import ServicesSection from '@/components/ServicesSection'
import PromotionsSection from '@/components/PromotionsSection'
import WhyChooseUsSection from '@/components/WhyChooseUsSection'
import ReviewsSection from '@/components/ReviewsSection'
import AboutSection from '@/components/AboutSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <SyntraHero />
      <ServicesSection />
      <PromotionsSection />
      <WhyChooseUsSection />
      <ReviewsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
      </MotionConfig>
    </LazyMotion>
  )
}
