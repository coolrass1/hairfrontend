"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Star, Truck, ShieldCheck, RefreshCw } from "lucide-react";

const PRODUCT_GALLERY = [
  "/luxury/Hand-Made-Virgin-613-Blonde-Frontal-Wig.jpeg",
  "/luxury/Hand-Made-Virgin-613-Blonde-Frontal-Wig.jpeg",
  "/luxury/Hand-Made-Virgin-613-Blonde-Frontal-Wig.jpeg",
];

const LENGTHS = ["12\"", "14\"", "16\"", "18\"", "20\"", "22\"", "24\"", "26\"", "28\"", "30\""];

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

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
                <BreadcrumbLink href="/wigs" className="text-[10px] font-bold tracking-widest uppercase">Wigs</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-[10px] font-bold tracking-widest uppercase text-primary">Pre-Made Virgin #613 Blonde Frontal lace Wig</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/30">
              <Image
                src={PRODUCT_GALLERY[selectedImage]}
                alt="Pre-Made Virgin #613 Blonde Frontal lace Wig Main"
                fill
                className="object-cover transition-all duration-500"
                priority
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {PRODUCT_GALLERY.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-square overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`Gallery ${idx}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info & Selection */}
          <div className="flex flex-col space-y-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex text-secondary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-medium text-muted-foreground">(24 Reviews)</span>
              </div>
              <h1 className="font-serif text-3xl font-bold text-primary lg:text-5xl mb-4 tracking-tight">
                Pre-Made Virgin #613 Blonde Frontal lace Wig
              </h1>
              <div className="flex items-baseline space-x-4">
                <span className="text-2xl font-bold text-secondary">$300.00 – $420.00</span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground italic">
              Our Pre-Made Virgin #613 Blonde Frontal lace Wig is the epitome of elegance. Hand-crafted with precision, it offers a flawless finish and a natural look that lasts.
            </p>

            <Separator />

            {/* Selection Form */}
            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="length" className="text-[10px] font-bold tracking-widest uppercase">Length</Label>
                <Select>
                  <SelectTrigger id="length" className="rounded-none border-border/50 h-12 focus:ring-primary">
                    <SelectValue placeholder="Choose a length" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none">
                    {LENGTHS.map((len) => (
                      <SelectItem key={len} value={len} className="text-xs">{len}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end space-x-4">
                <div className="space-y-3 w-24">
                  <Label htmlFor="quantity" className="text-[10px] font-bold tracking-widest uppercase">Qty</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="rounded-none border-border/50 h-12 focus:ring-primary text-center"
                  />
                </div>
                <Button className="flex-grow rounded-none bg-primary text-white hover:bg-primary/90 h-12 text-[10px] font-bold tracking-[0.2em] transition-all transform active:scale-[0.98]">
                  ADD TO CART
                </Button>
              </div>
            </div>

            <Separator />

            {/* Trust Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="flex items-center space-x-3">
                <Truck className="h-5 w-5 text-secondary" />
                <span className="text-[10px] font-bold tracking-wider uppercase">Free UK Shipping</span>
              </div>
              <div className="flex items-center space-x-3">
                <ShieldCheck className="h-5 w-5 text-secondary" />
                <span className="text-[10px] font-bold tracking-wider uppercase">100% Virgin Hair</span>
              </div>
              <div className="flex items-center space-x-3">
                <RefreshCw className="h-5 w-5 text-secondary" />
                <span className="text-[10px] font-bold tracking-wider uppercase">Easy Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Tabs */}
        <div className="mt-20">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start rounded-none bg-transparent border-b border-border/50 h-auto p-0 space-x-8">
              <TabsTrigger
                value="description"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-[10px] font-bold tracking-widest uppercase"
              >
                Description
              </TabsTrigger>
              <TabsTrigger
                value="additional"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-[10px] font-bold tracking-widest uppercase"
              >
                Additional Information
              </TabsTrigger>
              <TabsTrigger
                value="shipping"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-[10px] font-bold tracking-widest uppercase"
              >
                Shipping & Returns
              </TabsTrigger>
            </TabsList>
            <div className="py-8">
              <TabsContent value="description" className="mt-0">
                <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
                  <p className="mb-4">
                    The Pre-Made Virgin #613 Blonde Frontal lace Wig is highly sought after due to its incredible craftsmanship and versatility. Made with premium quality materials, it can be styled to match any look.
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Texture: Natural</li>
                    <li>Color: Varies by product</li>
                    <li>Weight: 100g per bundle</li>
                    <li>Material: 100% Virgin Human Hair</li>
                    <li>Longevity: Can last up to 2 years with proper care</li>
                  </ul>
                </div>
              </TabsContent>
              <TabsContent value="additional" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                  <div className="flex justify-between border-b border-border/20 py-3">
                    <span className="font-bold uppercase tracking-wider text-[10px]">Hair Grade</span>
                    <span className="text-muted-foreground">12A Premium</span>
                  </div>
                  <div className="flex justify-between border-b border-border/20 py-3">
                    <span className="font-bold uppercase tracking-wider text-[10px]">Luster</span>
                    <span className="text-muted-foreground">High/Silky</span>
                  </div>
                  <div className="flex justify-between border-b border-border/20 py-3">
                    <span className="font-bold uppercase tracking-wider text-[10px]">Chemicals</span>
                    <span className="text-muted-foreground">None</span>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="shipping" className="mt-0">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We offer fast and reliable shipping across the UK and internationally. Orders are typically processed within 24 hours. For hygiene reasons, returns are only accepted on unopened and unused products within 14 days of purchase.
                </p>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
