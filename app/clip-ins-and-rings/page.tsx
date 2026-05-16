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

const PRODUCTS = [
  {
    id: 1,
    name: "Clip-Ins",
    price: "£135.00 – £200.00",
    image: "/luxury/clip-ins-group.png",
    onSale: false,
    link: "#",
    badge: "",
  },
  {
    id: 2,
    name: "Tape-in & Nano Rings",
    price: "Coming soon",
    image: "/product_detail_bundle_close_up.png",
    onSale: false,
    link: "#",
    badge: "Coming Soon",
  },
];

export default function ClipInsPage() {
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
                <BreadcrumbPage className="text-[10px] font-bold tracking-widest uppercase text-primary">Clip-ins & Rings</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Header Section */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-primary lg:text-5xl mb-4">
            Clip-in, Tape-in & Nano Rings
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto italic leading-relaxed">
            Enhance your length and volume instantly with our premium virgin hair clip-ins and rings. Designed for seamless blending and effortless beauty.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-muted/30 overflow-hidden mb-6">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {product.badge && (
                  <Badge className="absolute top-4 left-4 rounded-none bg-primary text-white border-none text-[10px] font-bold tracking-widest px-3 py-1 uppercase">
                    {product.badge}
                  </Badge>
                )}

                <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Button className="w-full rounded-none bg-primary text-white hover:bg-primary/90 text-[10px] font-bold tracking-[0.2em] py-6" asChild>
                    <Link href={product.link}>
                      {product.badge === "Coming Soon" ? "NOTIFY ME" : "SELECT OPTIONS"}
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-serif text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-center space-x-3">
                  <span className="text-sm font-bold text-secondary">
                    {product.price}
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
