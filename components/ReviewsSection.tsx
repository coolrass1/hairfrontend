import React from "react";

export function ReviewsSection() {
  return (
    <section className="bg-black py-20 text-center">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-[32px] md:text-[50px] text-white uppercase tracking-tight mb-12">
          THOUSANDS OF 5-STAR REVIEWS
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Review 1 */}
          <div className="bg-white p-10 text-center flex flex-col items-center shadow-sm">
            <div className="flex gap-1 mb-6 text-black">
              {[1,2,3,4,5].map(i => <span key={i} className="text-xl">★</span>)}
            </div>
            <p className="font-sans text-[16px] text-[#333] mb-6 leading-relaxed italic">
              "Absolutely flawless. The hair blends perfectly with my natural texture and holds curls for days."
            </p>
            <span className="font-sans text-[14px] uppercase tracking-widest text-black font-bold">- Sarah M.</span>
          </div>
          {/* Review 2 */}
          <div className="bg-white p-10 text-center flex flex-col items-center shadow-sm">
            <div className="flex gap-1 mb-6 text-black">
              {[1,2,3,4,5].map(i => <span key={i} className="text-xl">★</span>)}
            </div>
            <p className="font-sans text-[16px] text-[#333] mb-6 leading-relaxed italic">
              "The best virgin hair I've ever purchased. Minimal shedding and incredibly soft to the touch."
            </p>
            <span className="font-sans text-[14px] uppercase tracking-widest text-black font-bold">- Jessica T.</span>
          </div>
          {/* Review 3 */}
          <div className="bg-white p-10 text-center flex flex-col items-center shadow-sm">
            <div className="flex gap-1 mb-6 text-black">
              {[1,2,3,4,5].map(i => <span key={i} className="text-xl">★</span>)}
            </div>
            <p className="font-sans text-[16px] text-[#333] mb-6 leading-relaxed italic">
              "Customer service is unmatched and the bundles are thick from root to tip. Highly recommend!"
            </p>
            <span className="font-sans text-[14px] uppercase tracking-widest text-black font-bold">- Chloe R.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
