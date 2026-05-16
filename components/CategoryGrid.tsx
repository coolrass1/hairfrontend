import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CategoryGrid() {
  return (
    <section className="w-full bg-background py-12 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Main Category: Virgin Bundles */}
          <div className="relative aspect-[4/5] lg:aspect-auto lg:h-[700px] overflow-hidden group">
            <Image
              src="/category_bundles.png"
              alt="Virgin Bundles"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 text-center text-white">
              <h2 className="font-serif text-4xl font-bold mb-6 lg:text-6xl tracking-tight">
                Virgin <br /> Bundles
              </h2>
              <Button
                variant="outline"
                className="rounded-none border-white text-white hover:bg-white hover:text-primary px-8 py-6 text-xs font-bold tracking-[0.2em] bg-transparent"
                asChild
              >
                <Link href="/bundles">EXPLORE COLLECTION</Link>
              </Button>
            </div>
          </div>

          {/* Right Column: Wigs & Essentials */}
          <div className="flex flex-col gap-6">
            {/* Hand Made Wigs */}
            <div className="relative flex-1 aspect-[16/9] lg:aspect-auto overflow-hidden group">
              <Image
                src="/category_wigs.png"
                alt="Hand Made Wigs"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                <h2 className="font-serif text-3xl font-bold mb-4 lg:text-4xl">
                  Hand <br /> Made Wigs
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-none border-white text-white hover:bg-white hover:text-primary px-6 py-4 text-[10px] font-bold tracking-[0.2em] bg-transparent"
                >
                  SHOP WIGS
                </Button>
              </div>
            </div>

            {/* Luxury Essentials */}
            <div className="relative flex-1 aspect-[16/9] lg:aspect-auto overflow-hidden group">
              <Image
                src="/category_essentials.png"
                alt="Luxury Essentials"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                <h2 className="font-serif text-3xl font-bold mb-4 lg:text-4xl">
                  Luxury <br /> Essentials
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-none border-white text-white hover:bg-white hover:text-primary px-6 py-4 text-[10px] font-bold tracking-[0.2em] bg-transparent"
                >
                  DISCOVER TOOLS
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
