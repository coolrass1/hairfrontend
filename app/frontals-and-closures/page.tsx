import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const FRONTALS_PRODUCTS = [
  {
    id: 1,
    name: "360 Lace Frontal (Ear-to-Ear)",
    price: "120.00",
    image: "/product_2.png",
    onSale: false,
  },
  {
    id: 2,
    name: "613 Russian Blonde Lace Closure",
    price: "85.00",
    image: "/product_russian_blonde.png",
    onSale: false,
  },
  {
    id: 3,
    name: "613 Russian Blonde Lace Frontal",
    price: "110.00",
    image: "/product_russian_blonde.png",
    onSale: false,
  },
  {
    id: 4,
    name: "Lace Closure (4x4, 5x5, 6x6)",
    price: "75.00",
    image: "/product_2.png",
    onSale: false,
  },
  {
    id: 5,
    name: "Lace Frontal (13x4, 13x6)",
    price: "95.00",
    image: "/product_2.png",
    onSale: true,
    originalPrice: "115.00",
  },
];

export default function FrontalsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="text-[10px] font-bold tracking-widest uppercase">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-[10px] font-bold tracking-widest uppercase text-primary">Frontals & Closures</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Header Section */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-primary lg:text-5xl mb-4">
            Frontals & Closures
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto italic leading-relaxed">
            Achieve a flawless, natural-looking hairline with our high-definition lace frontals and closures. Designed for ultimate realism and versatility.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {FRONTALS_PRODUCTS.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-muted/30 overflow-hidden mb-6">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {product.onSale && (
                  <Badge className="absolute top-4 left-4 rounded-none bg-secondary text-white border-none text-[10px] font-bold tracking-widest px-3 py-1 uppercase">
                    Sale
                  </Badge>
                )}

                <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Button className="w-full rounded-none bg-primary text-white hover:bg-primary/90 text-[10px] font-bold tracking-[0.2em] py-6">
                    SELECT OPTIONS
                  </Button>
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-serif text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-center space-x-3">
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through decoration-primary/30">
                      ${product.originalPrice}
                    </span>
                  )}
                  <span className="text-sm font-bold text-secondary">
                    ${product.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
