import React from "react";
import Image from "next/image";
import Link from "next/link";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const IG_POSTS = [
  { id: 1, image: "/luxury/IMG_1417.jpg", link: "#" },
  { id: 2, image: "/luxury/frontal-short-wig-scaled-1.jpg", link: "#" },
  { id: 3, image: "/luxury/Hand-Made-Virgin-613-Blonde-Frontal-Wig.jpeg", link: "#" },
  { id: 4, image: "/luxury/virgin-full-fringe-bob-wig.jpg", link: "#" },
];

export function SocialProof() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center md:text-left">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary/70 mb-2 block">Join the Community</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">@RealLuxuryHair</h2>
          </div>
          <Link 
            href="#" 
            className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors border-b border-foreground hover:border-primary pb-1"
          >
            <InstagramIcon className="w-4 h-4" />
            Follow Us on Instagram
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {IG_POSTS.map((post) => (
            <Link key={post.id} href={post.link} className="group relative aspect-square overflow-hidden bg-muted/30">
              <Image
                src={post.image}
                alt={`Instagram post ${post.id}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <InstagramIcon className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
