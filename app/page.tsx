import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PromoSplit } from "@/components/PromoSplit";
import { BundleDealsCarousel } from "@/components/BundleDealsCarousel";
import { CollectionHighlight } from "@/components/CollectionHighlight";
import { ShopByTexture } from "@/components/ShopByTexture";
import { ReviewsSection } from "@/components/ReviewsSection";
import { Footer } from "@/components/Footer";
import { FadeIn } from "@/components/FadeIn";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <FadeIn><PromoSplit /></FadeIn>
        <FadeIn><ShopByTexture /></FadeIn>
        <FadeIn><CollectionHighlight /></FadeIn>
        <FadeIn><BundleDealsCarousel /></FadeIn>
        <FadeIn><ReviewsSection /></FadeIn>
      </main>
      <Footer />
    </div>
  );
}
