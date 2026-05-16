import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const COLLECTIONS = [
  {
    name: "BUNDLES COLLECTION",
    href: "/bundles",
    image: "/category_bundles.png",
  },
  {
    name: "WIGS COLLECTION",
    href: "/wigs",
    image: "/category_wigs.png",
  },
  {
    name: "FRONTALS & CLOSURES",
    href: "/frontals-and-closures",
    image: "/product_1.png",
  },
  {
    name: "CLIP-INS & RINGS",
    href: "/clip-ins-and-rings",
    image: "/category_essentials.png",
  },
];

export default function CollectionsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fbf9f5]">
      <Header />
      
      <main className="flex-grow pb-32">
        {/* Header Section */}
        <div className="py-20 text-center lg:py-32">
          <h1 className="font-serif text-5xl font-light tracking-widest text-[#1b1c1a] uppercase lg:text-7xl">
            Catalog
          </h1>
        </div>

        {/* Collections Grid */}
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-x-12 gap-y-24 md:grid-cols-2">
            {COLLECTIONS.map((collection) => (
              <Link href={collection.href} key={collection.name} className="group flex flex-col items-center block">
                {/* Image Container */}
                <div className="relative mb-8 aspect-[3/4] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>
                
                {/* Title */}
                <h2 className="font-serif text-sm font-medium tracking-[0.2em] text-[#1b1c1a] uppercase md:text-base">
                  {collection.name}
                </h2>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
