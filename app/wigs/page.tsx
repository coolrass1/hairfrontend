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

const WIG_PRODUCTS = [
  {
    id: 1,
    name: "Full Fringe Wig",
    price: "210.00 – 290.00",
    image: "/luxury/virgin-full-fringe-bob-wig.jpg",
    onSale: false,
  },
  {
    id: 2,
    name: "Pre-Made Virgin Frontal Short Wigs",
    price: "120.00 – 220.00",
    image: "/luxury/frontal-short-wig-scaled-1.jpg",
    onSale: false,
  },
  {
    id: 3,
    name: "Pre-Made Virgin Frontal Bob Wigs",
    price: "220.00 – 290.00",
    image: "/luxury/IMG_1417.jpg",
    onSale: false,
  },
  {
    id: 4,
    name: "Hand Made Virgin #613 Blonde Frontal Wig",
    price: "475.00 – 745.00",
    image: "/luxury/Hand-Made-Virgin-613-Blonde-Frontal-Wig.jpeg",
    onSale: false,
  },
  {
    id: 5,
    name: "Hand Made Virgin Blonde Lace Closure Wig",
    price: "420.00 – 660.00",
    image: "/luxury/Hand-Made-Virgin-613-Blonde-Lace-Closure-Wig.jpeg",
    onSale: false,
  },
  {
    id: 6,
    name: "Hand Made Virgin Closure Lace Wig",
    price: "345.00 – 565.00",
    image: "/luxury/IMG_2303.jpeg",
    onSale: false,
  },
  {
    id: 7,
    name: "Hand Made Virgin Frontal Lace Wig",
    price: "395.00 – 615.00",
    image: "/luxury/Hand-Made-Virgin-Frontal-Lace-Wig.jpeg",
    onSale: false,
  },
  {
    id: 8,
    name: "Pre-Made Virgin #613 Blonde Frontal lace Wig",
    price: "300.00 – 420.00",
    image: "/luxury/Hand-Made-Virgin-613-Blonde-Frontal-Wig.jpeg",
    onSale: false,
  },
  {
    id: 9,
    name: "Pre-Made Virgin Full/Frontal lace Wig",
    price: "250.00 – 405.00",
    image: "/luxury/full-lace-wig.jpg",
    onSale: false,
  },
];

export default function WigsPage() {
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
                <BreadcrumbPage className="text-[10px] font-bold tracking-widest uppercase text-primary">Wigs</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Header Section */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-primary lg:text-5xl mb-4">
            Luxury Wigs
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto italic leading-relaxed">
            Discover our collection of hand-made and pre-made virgin hair wigs. From sleek bobs to voluminous waves, find the perfect crown to complement your beauty.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {WIG_PRODUCTS.map((product) => {
            const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            return (
            <Link key={product.id} href={`/products/${slug}`} className="group cursor-pointer block">
              <div className="relative aspect-[4/5] bg-muted/30 overflow-hidden mb-6">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {product.onSale && (
                  <Badge className="absolute top-4 left-4 rounded-none bg-secondary text-white border-none text-[10px] font-bold tracking-widest px-3 py-1 uppercase">
                    Sale
                  </Badge>
                )}

                <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Button className="w-full rounded-none bg-primary text-white hover:bg-primary/90 text-[10px] font-bold tracking-[0.2em] py-6 pointer-events-none">
                    SELECT OPTIONS
                  </Button>
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-serif text-xl font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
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
            </Link>
          )})}
        </div>
      </main>

      <Footer />
    </div>
  );
}
