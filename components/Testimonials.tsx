"use client";

import React from "react";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const REVIEWS = [
  {
    id: 1,
    name: "Sarah M.",
    location: "London, UK",
    text: "Absolutely in love with these bundles! The hair is so soft, minimal shedding, and holds a curl for days. This is exactly what luxury hair should feel like.",
    product: "Peruvian Silky Straight"
  },
  {
    id: 2,
    name: "Jessica T.",
    location: "New York, USA",
    text: "I've been wearing extensions for 10 years and this is by far the best quality I've ever purchased. The frontal melted perfectly into my skin.",
    product: "Hand Made Virgin Frontal"
  },
  {
    id: 3,
    name: "Chloe R.",
    location: "Paris, FR",
    text: "The Body Wave texture is gorgeous. Even after coloring it to match my natural hair, the luster and bounce remained. Highly recommend!",
    product: "Body Wave Bundle Deal"
  },
  {
    id: 4,
    name: "Aisha K.",
    location: "Toronto, CA",
    text: "Customer service was amazing and the shipping was fast. The wig itself is flawless and the lace is truly undetectable.",
    product: "Full Lace Wig"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4 text-accent">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-current" />
            ))}
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-light leading-tight">
            Loved by Thousands <br />
            <span className="italic font-bold">Around the World</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full relative"
          >
            <CarouselContent>
              {REVIEWS.map((review) => (
                <CarouselItem key={review.id}>
                  <div className="flex flex-col items-center text-center px-4 md:px-16">
                    <p className="text-xl md:text-2xl lg:text-3xl font-serif leading-relaxed mb-8 italic text-primary-foreground/90">
                      "{review.text}"
                    </p>
                    <div className="w-12 h-[1px] bg-accent mb-6" />
                    <h4 className="text-sm font-bold tracking-widest uppercase mb-1">
                      {review.name}
                    </h4>
                    <p className="text-xs tracking-wider text-primary-foreground/60 uppercase mb-4">
                      {review.location}
                    </p>
                    <span className="inline-block border border-primary-foreground/20 px-4 py-1 text-[10px] font-bold tracking-[0.2em] uppercase">
                      {review.product}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="absolute -left-12 top-1/2 -translate-y-1/2 border-primary-foreground/30 text-primary-foreground hover:bg-white hover:text-primary bg-transparent" />
              <CarouselNext className="absolute -right-12 top-1/2 -translate-y-1/2 border-primary-foreground/30 text-primary-foreground hover:bg-white hover:text-primary bg-transparent" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
