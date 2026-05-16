"use client";

import React from "react";
import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Bundles", href: "/bundles" },
  { label: "Frontals, 360 Frontals & Closures", href: "/frontals-and-closures" },
  { label: "Clip-in, Tape-in & Nano Rings", href: "/clip-ins-and-rings" },
  { label: "Bundle Deals", href: "/bundle-deals" },
  { label: "Wigs", href: "/wigs" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex flex-col"
    >
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-center text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase w-full">
        The Original Virgin Hair Brand - Free Shipping on Orders Over $150
      </div>

      <div className="container mx-auto">
        {/* Top Row: Search/Menu (Left), Logo (Center), Icons (Right) */}
        <div className="flex h-16 items-center justify-between px-4 lg:px-8">
          <div className="flex-1 flex items-center justify-start">
            <button className="xl:hidden p-2 text-foreground hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            </button>
            <div className="hidden xl:flex space-x-4">
               <button className="p-2 text-foreground hover:text-primary transition-colors">
                 <Search className="h-5 w-5" />
               </button>
            </div>
          </div>

          <div className="flex-shrink-0 flex justify-center items-center">
            <Link href="/" className="flex items-center">
              <span className="font-serif text-2xl lg:text-3xl font-bold tracking-tighter text-primary whitespace-nowrap uppercase">
                Real Luxury Hair
              </span>
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-end space-x-2 lg:space-x-4">
            <button className="xl:hidden p-2 text-foreground hover:text-primary transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button className="p-2 text-foreground hover:text-primary transition-colors">
              <User className="h-5 w-5" />
            </button>
            <button className="p-2 text-foreground hover:text-primary transition-colors relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-white">
                0
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Row: Navigation (Desktop Only) */}
        <div className="hidden xl:flex h-12 w-full justify-center items-center px-4 border-t border-border/20">
          <NavigationMenu>
            <NavigationMenuList className="gap-4">
              {NAV_ITEMS.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <NavigationMenuItem>
                    <Link href={item.href} legacyBehavior passHref>
                      <NavigationMenuLink
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "bg-transparent text-[11px] font-bold tracking-[0.15em] uppercase text-foreground hover:bg-accent hover:text-accent-foreground px-3 py-2"
                        )}
                      >
                        {item.label}
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                </motion.div>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </motion.header>
  );
}
