import React from "react";
import Image from "next/image";
import Link from "next/link";

const TEXTURES = [
  {
    id: 1,
    name: "STRAIGHT",
    image: "/product_peruvian_straight.png",
    link: "/bundles",
  },
  {
    id: 2,
    name: "WAVY",
    image: "/product_peruvian_bodywave.png",
    link: "/bundles",
  },
  {
    id: 3,
    name: "CURLY",
    image: "/product_mongolian_curly.png",
    link: "/bundles",
  },
  {
    id: 4,
    name: "BLONDE",
    image: "/product_russian_blonde.png",
    link: "/wigs",
  },
];

export function ShopByTexture() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="font-serif text-[36px] md:text-[50px] font-normal text-black text-center mb-12 uppercase tracking-tight">
          SHOP BY TEXTURE
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {TEXTURES.map((texture) => (
            <Link 
              key={texture.id} 
              href={texture.link}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-5 bg-[#F9F9F9]">
                <Image
                  src={texture.image}
                  alt={texture.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="font-sans text-[14px] md:text-[16px] font-bold text-black text-center uppercase tracking-widest transition-colors group-hover:text-[#4C8DB3]">
                {texture.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
