import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CollectionHighlight() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative">
        <div className="relative w-full h-[600px] md:h-[700px]">
          {/* Full Width Image */}
          <Image
            src="/luxury/IMG_1417.jpg"
            alt="Collection Highlight"
            fill
            className="object-cover object-[center_30%]"
          />
          
          {/* Overlapping Content Box */}
          <div className="absolute bottom-0 right-0 md:bottom-12 md:right-12 bg-white p-8 md:p-12 max-w-md w-full md:w-auto text-center shadow-xl">
            <h2 className="font-serif text-[32px] md:text-[46px] font-normal text-black leading-none mb-5 uppercase tracking-tight">
              PURE<br />ELEGANCE
            </h2>
            <p className="font-sans text-[16px] text-[#555] mb-8 font-normal leading-relaxed">
              Explore our exclusive collections crafted from premium virgin hair. Experience the ultimate luxury and unmatched quality today.
            </p>
            <Link href="/collections" passHref>
              <Button className="rounded-none bg-[#4C8DB3] hover:bg-[#3A6F8F] text-white uppercase font-sans text-[13px] tracking-widest px-8 py-6 h-auto border-none w-full transition-colors">
                SHOP NOW
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
