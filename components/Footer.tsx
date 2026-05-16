import React from "react";
import Link from "next/link";

const FOOTER_LINKS = [
  { label: "About Us", href: "#" },
  { label: "Shipping Policy", href: "#" },
  { label: "Returns", href: "#" },
  { label: "FAQ", href: "#" },
];

export function Footer() {
  return (
    <footer className="w-full bg-background border-t border-border/50 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12">
          {/* Links Left */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[10px] font-bold tracking-[0.1em] text-foreground/70 hover:text-primary transition-colors uppercase"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Logo Center */}
          <div className="order-first md:order-none">
            <Link href="/" className="flex flex-col items-center">
              <span className="font-serif text-xl font-bold tracking-tighter text-primary">
                REAL LUXURY HAIR
              </span>
            </Link>
          </div>

          {/* Wholesale & Socials Right */}
          <div className="flex flex-col md:flex-row items-center gap-8">
            <Link
              href="#"
              className="text-[10px] font-bold tracking-[0.1em] text-foreground/70 hover:text-primary transition-colors uppercase"
            >
              Wholesale
            </Link>
            <div className="flex items-center space-x-6">
              <Link href="#" className="text-foreground/70 hover:text-primary">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.31.975.975 1.247 2.242 1.31 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.31 3.608-.975.975-2.242 1.247-3.608 1.31-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.31-.975-.975-1.247-2.242-1.31-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.334-2.633 1.31-3.608.975-.975 2.242-1.247 3.608-1.31 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.337 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.337-.2 6.78-2.618 6.98-6.98.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.338-2.617-6.78-6.98-6.98-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </Link>
              <Link href="#" className="text-foreground/70 hover:text-primary">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                </svg>
              </Link>
              <Link href="#" className="text-foreground/70 hover:text-primary">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461-2.272 0-4.385-.661-6.175-1.795.316.037.632.057.957.057 1.884 0 3.616-.641 4.997-1.72-1.754-.033-3.235-1.191-3.746-2.784.244.047.496.073.754.073.367 0 .724-.049 1.061-.141-1.835-.371-3.207-1.991-3.207-3.93v-.05c.54.3 1.157.482 1.815.503-1.077-.717-1.785-1.941-1.785-3.33 0-.734.198-1.42.544-2.008 1.977 2.428 4.935 4.026 8.265 4.193-.068-.293-.102-.599-.102-.913 0-2.213 1.794-4.007 4.006-4.007 1.152 0 2.193.486 2.923 1.265.913-.178 1.771-.512 2.545-.972-.3.933-.933 1.716-1.758 2.21.81-.097 1.583-.312 2.301-.63-.538.804-1.218 1.51-2.01 2.083z" />
                </svg>
              </Link>
              <Link href="#" className="text-foreground/70 hover:text-primary">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border/20 pt-8 text-center">
          <p className="text-[10px] text-muted-foreground tracking-widest uppercase">
            © {new Date().getFullYear()} REAL LUXURY HAIR. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
