import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PromoSplit() {
  return (
    <section className="bg-[#F3F3F3] py-16 md:py-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Images Side */}
          <div className="w-full lg:w-1/2 relative h-[500px] md:h-[600px]">
            {/* Back Image */}
            <div className="absolute top-0 left-0 w-[65%] h-[80%] z-0">
              <Image 
                src="/luxury/Hand-Made-Virgin-613-Blonde-Lace-Closure-Wig.jpeg" 
                alt="Blonde Lace Closure" 
                fill 
                className="object-cover"
              />
            </div>
            {/* Front Image */}
            <div className="absolute bottom-0 right-[10%] w-[60%] h-[80%] z-10 border-[12px] border-[#F3F3F3] shadow-lg">
              <Image 
                src="/luxury/Hand-Made-Virgin-Frontal-Lace-Wig.jpeg" 
                alt="Frontal Lace Wig" 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2 text-center lg:text-left flex flex-col items-center lg:items-start justify-center">
            <h2 className="font-serif text-[40px] md:text-[50px] lg:text-[70px] uppercase tracking-tight text-black leading-none mb-6">
              FLAWLESS<br />MATCH
            </h2>
            <p className="font-sans text-[17px] md:text-[19px] text-[#444] mb-8 max-w-md mx-auto lg:mx-0 leading-relaxed font-normal">
              Our Lace Frontals and Closures are meticulously handcrafted to provide an undetectable, natural hairline. Blend seamlessly with our premium virgin hair bundles.
            </p>
            <Link href="/collections" passHref>
              <Button className="rounded-none bg-black hover:bg-[#333] text-white uppercase font-sans text-[13px] tracking-widest px-10 py-6 h-auto border-none transition-colors">
                SHOP FRONTALS & CLOSURES
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
