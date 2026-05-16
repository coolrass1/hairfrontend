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

const BUNDLE_DEALS = [
  {
    id: 1,
    name: "3 Bundles + Free Closure, Free Frontal, Free Bundle",
    price: "230.00 – 360.00",
    image: "/product_1.png",
    onSale: true,
    tag: "POPULAR DEAL",
  },
  {
    id: 2,
    name: "Exclusive 5-Bundle Deal",
    price: "175.00 – 280.00",
    image: "/product_2.png",
    onSale: false,
    tag: "BEST VALUE",
  },
];

export default function BundleDealsPage() {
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
                <BreadcrumbPage className="text-[10px] font-bold tracking-widest uppercase text-primary">Bundle Deals</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Header Section */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-primary lg:text-5xl mb-4">
            Bundle Deals
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto italic leading-relaxed">
            Maximize your value with our exclusive bundle deals. Get premium hair sets complete with closures or frontals for a full, flawless look at unbeatable prices.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 max-w-5xl mx-auto">
          {BUNDLE_DEALS.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-muted/30 overflow-hidden mb-6">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                <Badge className="absolute top-4 left-4 rounded-none bg-primary text-white border-none text-[10px] font-bold tracking-widest px-3 py-1 uppercase">
                  {product.tag}
                </Badge>

                <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Button className="w-full rounded-none bg-primary text-white hover:bg-primary/90 text-[10px] font-bold tracking-[0.2em] py-6" asChild>
                    <Link href={product.id === 1 ? "/products/bundles-free-closure-free-frontal-free-bundle" : "#"}>
                      SELECT OPTIONS
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-serif text-xl font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-center space-x-3">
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
