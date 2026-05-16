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
import { Star, Truck, ShieldCheck, Gift } from "lucide-react";

const PRODUCT_IMAGES = [
  "/product_1.png",
  "/product_2.png",
  "/product_detail_bundle_close_up.png",
];

const BUNDLE_COMBINATIONS = [
  "12”,12”,12”", "12”,14”,16”", "14”,16”,18”", "16”,16”,16”", 
  "16”,18”,20”", "18”,18”,18”", "20”,20”,20”", "20”,22”,22”", 
  "22”,22”,22”", "22”,24”,24”", "24”,24”,24”", "24”,26”,26”", 
  "26”,26”,26”"
];

const TEXTURES = ["Straight", "Bodywave", "Curly"];
const BONUS_ITEMS = ["Free Bundle", "Free Closure", "Free Frontal"];

export default function BundleDealDetailPage() {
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
                <BreadcrumbLink href="/bundle-deals" className="text-[10px] font-bold tracking-widest uppercase">Bundle Deals</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-[10px] font-bold tracking-widest uppercase text-primary">3 Bundles + Free Gift</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted/30">
              <Image
                src={PRODUCT_IMAGES[selectedImage]}
                alt="Bundle Deal Main"
                fill
                className="object-cover transition-all duration-500"
                priority
              />
              <Badge className="absolute top-6 left-6 rounded-none bg-primary text-white border-none text-[10px] font-bold tracking-widest px-4 py-2 uppercase">
                Best Value
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {PRODUCT_IMAGES.map((img, idx) => (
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

          {/* Right: Product Info & Complex Selection */}
          <div className="flex flex-col space-y-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex text-secondary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-medium text-muted-foreground">(56 Reviews)</span>
              </div>
              <h1 className="font-serif text-3xl font-bold text-primary lg:text-5xl mb-4 tracking-tight leading-tight">
                Bundles + Free Closure, Free Frontal, Free Bundle
              </h1>
              <div className="flex items-baseline space-x-4">
                <span className="text-2xl font-bold text-secondary">$230.00 – $360.00</span>
              </div>
            </div>

            <div className="bg-accent/30 p-4 border-l-4 border-secondary flex items-start space-x-4">
              <Gift className="h-6 w-6 text-secondary mt-1 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">PROMOTIONAL OFFER</p>
                <p className="text-sm text-muted-foreground italic">
                  Choose a free bundle, closure, or frontal. The bonus item will be one size down from your shortest selected bundle.
                </p>
              </div>
            </div>

            <Separator />

            {/* Selection Form */}
            <div className="space-y-6">
              {/* Bundle Combination */}
              <div className="space-y-3">
                <Label htmlFor="bundles" className="text-[10px] font-bold tracking-widest uppercase">Bundles Length (3-Bundle Combo)</Label>
                <Select>
                  <SelectTrigger id="bundles" className="rounded-none border-border/50 h-12 focus:ring-primary">
                    <SelectValue placeholder="Select combination" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none">
                    {BUNDLE_COMBINATIONS.map((combo) => (
                      <SelectItem key={combo} value={combo} className="text-xs">{combo}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Texture */}
              <div className="space-y-3">
                <Label htmlFor="texture" className="text-[10px] font-bold tracking-widest uppercase">Hair Texture</Label>
                <Select>
                  <SelectTrigger id="texture" className="rounded-none border-border/50 h-12 focus:ring-primary">
                    <SelectValue placeholder="Choose a texture" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none">
                    {TEXTURES.map((texture) => (
                      <SelectItem key={texture} value={texture} className="text-xs">{texture}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Bonus Item */}
              <div className="space-y-3">
                <Label htmlFor="bonus" className="text-[10px] font-bold tracking-widest uppercase">Choose Your Free Gift</Label>
                <Select>
                  <SelectTrigger id="bonus" className="rounded-none border-border/50 h-12 focus:ring-primary">
                    <SelectValue placeholder="Select your free item" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none">
                    {BONUS_ITEMS.map((item) => (
                      <SelectItem key={item} value={item} className="text-xs">{item}</SelectItem>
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

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 bg-muted/20 p-3">
                <Truck className="h-5 w-5 text-secondary" />
                <span className="text-[10px] font-bold tracking-wider uppercase">Free UK Shipping</span>
              </div>
              <div className="flex items-center space-x-3 bg-muted/20 p-3">
                <ShieldCheck className="h-5 w-5 text-secondary" />
                <span className="text-[10px] font-bold tracking-wider uppercase">100% Virgin Hair</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Tabs */}
        <div className="mt-20">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start rounded-none bg-transparent border-b border-border/50 h-auto p-0 space-x-8">
              <TabsTrigger value="description" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-[10px] font-bold tracking-widest uppercase">
                Promotion Details
              </TabsTrigger>
              <TabsTrigger value="additional" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-[10px] font-bold tracking-widest uppercase">
                Technical Info
              </TabsTrigger>
            </TabsList>
            <div className="py-8">
              <TabsContent value="description" className="mt-0">
                <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
                  <p className="mb-4 font-bold text-primary">HOW IT WORKS:</p>
                  <p className="mb-4">
                    The free bundle will be one size/inch down from your shortest bundle. 
                    For example, if you choose the 18”-20”-22” combination, you will get a free 16” bundle.
                  </p>
                  <p className="mb-4">
                    If you choose a free closure or frontal instead of a bundle, it will also be provided one size down from your shortest bundle length to ensure a natural tiered look.
                  </p>
                  <p>
                    All hair in this bundle deal is 100% Top Grade Virgin Hair, available in our most popular textures.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="additional" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                  <div className="flex justify-between border-b border-border/20 py-3">
                    <span className="font-bold uppercase tracking-wider text-[10px]">Material</span>
                    <span className="text-muted-foreground">100% Unprocessed Virgin Hair</span>
                  </div>
                  <div className="flex justify-between border-b border-border/20 py-3">
                    <span className="font-bold uppercase tracking-wider text-[10px]">Textures</span>
                    <span className="text-muted-foreground">Straight, Bodywave, Curly</span>
                  </div>
                  <div className="flex justify-between border-b border-border/20 py-3">
                    <span className="font-bold uppercase tracking-wider text-[10px]">Longevity</span>
                    <span className="text-muted-foreground">1-2 Years with care</span>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}
