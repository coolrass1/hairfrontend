import React from "react";
import { Leaf, Sparkles, ShieldCheck, Star } from "lucide-react";

const FEATURES = [
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "Ethically Sourced",
    description: "Our hair is ethically sourced by professionals.",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Natural Shine",
    description: "Support to maintain your natural shine.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Premium Support",
    description: "Provides communities for premium support.",
  },
];

export function Features() {
  return (
    <section className="w-full bg-background py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 items-start">
          {FEATURES.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center lg:items-start lg:text-left border-r last:border-r-0 border-border/50 px-4"
            >
              <div className="mb-4 text-secondary">{feature.icon}</div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">
                {feature.description}
              </p>
            </div>
          ))}

          {/* Customer Favorites */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left px-4">
            <h3 className="font-sans text-[10px] font-bold tracking-[0.2em] text-foreground mb-4 uppercase">
              CUSTOMER FAVORITES
            </h3>
            <div className="flex space-x-1 mb-2 text-secondary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-current" />
              ))}
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              Rated 4.9/5 by our clients
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
