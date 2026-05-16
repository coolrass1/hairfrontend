"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative w-full h-[calc(100vh-8rem)] min-h-[600px] flex items-center justify-center">
        {/* Background Video Container */}
        <div className="absolute inset-0 z-0">
          <video
            src="/luxury/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-[center_25%] brightness-[0.7] contrast-[1.1]"
          />
          {/* Subtle Overlay to ensure white text readability */}
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Content Container */}
        <div className="container relative z-10 mx-auto px-4 text-center flex flex-col items-center justify-center">
          
          {/* Main Headline - Huge Serif, Uppercase */}
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-serif text-white uppercase leading-none tracking-tight mb-4 md:mb-6"
            style={{ fontSize: "clamp(60px, 15vw, 200px)" }}
          >
            LUXURY HAIR
          </motion.h1>
          
          {/* Subheadline - Sans-serif, ~21px, centered */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-sans text-[18px] md:text-[21px] text-white max-w-2xl mx-auto mb-8 md:mb-10 font-normal leading-snug"
          >
            Discover our curated collection of ethically sourced, premium virgin hair. Crafted for the woman who demands excellence.
          </motion.p>

          {/* CTA Button - Solid, no border radius, light blue background */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <Link href="/collections" passHref>
              <Button
                className="rounded-none bg-[#4C8DB3] hover:bg-[#3A6F8F] text-white uppercase font-sans text-[13px] tracking-widest px-[25px] py-[24px] h-auto border-none transition-colors"
              >
                SHOP THE COLLECTION
              </Button>
            </Link>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
