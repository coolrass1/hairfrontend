"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const BUNDLE_DEALS = [
  {
    id: 1,
    name: "3 BUNDLES + CLOSURE",
    price: "$250.00 – $400.00",
    image: "/luxury/Bundles-Peruvian-Bodywave2.png",
    slug: "bundles-free-closure-free-frontal-free-bundle"
  },
  {
    id: 2,
    name: "3 BUNDLES + FRONTAL",
    price: "$300.00 – $450.00",
    image: "/luxury/Bundles-Mongolian-Exotic-Curly-1.png",
    slug: "bundles-free-closure-free-frontal-free-bundle"
  },
  {
    id: 3,
    name: "4 BUNDLE DEAL",
    price: "$320.00 – $480.00",
    image: "/category_bundles.png",
    slug: "bundles-free-closure-free-frontal-free-bundle"
  },
  {
    id: 4,
    name: "2 BUNDLES + CLOSURE",
    price: "$180.00 – $290.00",
    image: "/product_1.png",
    slug: "bundles-free-closure-free-frontal-free-bundle"
  }
];

export function BundleDealsCarousel() {
  return (
    <section className="py-20 bg-[#F9F9F9]">
      <div className="container mx-auto px-4 max-w-7xl relative">
        <h2 className="font-serif text-[36px] md:text-[50px] font-normal text-black text-center mb-12 uppercase tracking-tight">
          BUNDLE DEALS
        </h2>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full relative px-4 md:px-12"
        >
          <CarouselContent className="-ml-4 md:-ml-8">
            {BUNDLE_DEALS.map((deal) => (
              <CarouselItem key={deal.id} className="pl-4 md:pl-8 md:basis-1/2 lg:basis-1/3">
                <Link href={`/products/${deal.slug}`} className="group block text-center">
                  <div className="relative aspect-[4/5] bg-white overflow-hidden mb-6">
                    <Image
                      src={deal.image}
                      alt={deal.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-sans text-[15px] font-bold text-black uppercase tracking-widest mb-2 transition-colors group-hover:text-[#4C8DB3]">
                    {deal.name}
                  </h3>
                  <span className="text-[15px] text-[#666] font-normal">
                    {deal.price}
                  </span>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="left-0 border-black text-black hover:bg-black hover:text-white rounded-none w-10 h-10" />
            <CarouselNext className="right-0 border-black text-black hover:bg-black hover:text-white rounded-none w-10 h-10" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
