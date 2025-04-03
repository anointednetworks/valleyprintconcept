"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
}

export default function HeroSection({
  title = "Quality Printing. Exceptional Impact.",
  subtitle = "Expert craftsmanship and cutting-edge technology for all your printing needs. From business cards to apparel, we deliver excellence in every detail.",
  ctaText = "Request a Quote",
  ctaLink = "/contact",
  backgroundImage = "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1920&q=80",
}: HeroSectionProps) {
  return (
    <div className="relative h-[700px] w-full overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Premium printing services"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center text-white sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Headline */}
          <h1 className="mb-6 font-serif text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h1>

          {/* Subheading */}
          <p className="mb-8 text-lg text-gray-200 sm:text-xl md:text-2xl">
            {subtitle}
          </p>

          {/* CTA Button */}
          <Button
            size="lg"
            className="mt-4 bg-white px-8 text-base font-semibold text-black hover:bg-gray-100"
            asChild
          >
            <a href={ctaLink}>
              {ctaText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
