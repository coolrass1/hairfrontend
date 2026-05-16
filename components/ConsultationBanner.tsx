import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function ConsultationBanner() {
  return (
    <section className="relative w-full overflow-hidden h-[500px] flex items-center">
      <Image
        src="/salon_interior.png"
        alt="Luxury Salon"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10 flex justify-center">
        <div className="bg-white/95 backdrop-blur-sm p-8 lg:p-12 text-center max-w-2xl border border-border/50">
          <h2 className="font-serif text-3xl font-bold text-primary lg:text-4xl mb-4">
            Expert Styling & Consultations
          </h2>
          <p className="text-sm text-muted-foreground mb-8 leading-relaxed italic">
            "Lorem ipsum dolor sit amet, consectetur sozu or adipisioite with comman sesaln, memal scirkes and boturats."
          </p>
          <Button
            variant="outline"
            className="rounded-none border-primary text-primary hover:bg-primary hover:text-white px-8 py-6 text-xs font-bold tracking-[0.2em] bg-transparent"
          >
            BOOK AN APPOINTMENT
          </Button>
        </div>
      </div>
    </section>
  );
}
