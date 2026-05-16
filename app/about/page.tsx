import React from "react";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-primary py-24 text-center lg:py-32">
          <div className="container mx-auto px-4">
            <span className="mb-4 block text-xs font-bold tracking-[0.4em] text-secondary uppercase">
              Our Story
            </span>
            <h1 className="font-serif text-5xl font-light leading-tight text-white md:text-6xl lg:text-7xl">
              Real Luxury Hair
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-white/80 italic md:text-xl">
              "Perfect hair for those who care"
            </p>
          </div>
        </section>

        {/* Main Content Split */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-24">
              
              {/* Image Side */}
              <div className="relative w-full lg:w-1/2">
                <div className="aspect-[4/5] w-full overflow-hidden relative">
                  <Image
                    src="/about-boutique.png"
                    alt="Real Luxury Hair Boutique in London"
                    fill
                    className="object-cover object-center"
                    priority
                  />
                  {/* Decorative Border Frame */}
                  <div className="absolute inset-4 border border-secondary/30 hidden md:block" />
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-8 -right-8 -z-10 hidden h-64 w-64 bg-primary/5 lg:block" />
              </div>

              {/* Text Side */}
              <div className="w-full lg:w-1/2">
                <div className="flex flex-col gap-8">
                  <div>
                    <h2 className="mb-6 font-serif text-3xl font-light text-foreground md:text-4xl">
                      The UK's Finest Supplier
                    </h2>
                    <p className="text-base leading-relaxed text-foreground/70 md:text-lg">
                      Realluxury Hair is one of the UK's finest supplier of 100% Virgin hair extensions, Full Lace Wigs, Lace Frontal Wigs, Bundles, Clips, Tapes, Nano Rings also Frontals and Closures.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-4 font-serif text-2xl font-light text-foreground">
                      Uncompromising Quality
                    </h3>
                    <p className="mb-4 text-base leading-relaxed text-foreground/70 md:text-lg">
                      Realluxury Hair extensions and Lace wigs are perfect hair for those who care for "real virgin hair extensions". Our wigs are the best substitution for people with all types of hair conditions and it is an ideal replacement for people suffering from hair loss and those that fancy variety.
                    </p>
                    <p className="text-base leading-relaxed text-foreground/70 md:text-lg">
                      Created for long-term use, our wigs are made with the best undetectable materials for a natural look.
                    </p>
                  </div>

                  <div className="border-l-2 border-secondary pl-6 pt-2">
                    <p className="mb-2 text-sm font-bold tracking-[0.2em] text-primary uppercase">
                      Visit Our London Store
                    </p>
                    <p className="text-base leading-relaxed text-foreground/70 md:text-lg">
                      Our collection is available online and at our <strong>London W2 Hair store</strong> for immediate purchase.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Consultation & Contact CTA */}
        <section className="border-t border-border/40 bg-white py-20 lg:py-32">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-6 font-serif text-3xl font-light text-foreground md:text-5xl">
              Experience Real Luxury
            </h2>
            <p className="mx-auto mb-10 max-w-3xl text-base leading-relaxed text-foreground/70 md:text-lg">
              We are offering a free consultation in store. Call us to speak to our consultant. You can also book an appointment online for your choice of installation: Adhesive, Tape, Sew In, and Glueless fitting options.
            </p>
            
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Button
                size="lg"
                className="h-14 rounded-none bg-primary px-10 text-xs font-bold tracking-[0.2em] text-white hover:bg-primary/90"
              >
                BOOK APPOINTMENT
              </Button>
              <div className="flex flex-col items-center gap-1 sm:items-start">
                <span className="text-[10px] font-bold tracking-[0.2em] text-primary/60 uppercase">Call Us</span>
                <span className="font-serif text-xl font-medium text-foreground">0207 723 7449 / 07507 217500</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
