import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const PRODUCTS = [
  {
    id: 1,
    name: "Brazilian Deep Wave Bundle",
    price: "15.00",
    image: "/product_1.png",
    buttonLabel: "QUICK VIEW",
  },
  {
    id: 2,
    name: "HD Transparent Lace Frontal",
    price: "25.00",
    image: "/product_2.png",
    buttonLabel: "QUICK VIEW",
  },
  {
    id: 3,
    name: "Peruvian Silky Straight Wig",
    price: "25.00",
    image: "/product_3.png",
    buttonLabel: "QUICK VIEW",
  },
];

export function NewArrivals() {
  return (
    <section className="w-full bg-background py-12 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground lg:text-4xl">
              New Arrivals
            </h2>
          </div>
          <Link
            href="#"
            className="text-[10px] font-bold tracking-[0.2em] text-foreground hover:text-primary transition-colors uppercase border-b border-foreground/20 pb-1"
          >
            VIEW ALL ARRIVALS
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-[#f5f5f5] mb-6 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-8 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Button className="w-full rounded-none bg-primary text-white hover:bg-primary/90 text-[10px] font-bold tracking-[0.2em] py-6" asChild>
                    <Link href={product.id === 3 ? "/products/peruvian-silky-straight" : "#"}>
                      {product.buttonLabel}
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-lg font-medium text-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-sm font-bold text-secondary">
                  ${product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
