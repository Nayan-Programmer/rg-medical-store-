import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, LogIn, Phone } from "lucide-react";
import logo from "@assets/491454292_17944432037990942_2665104912784424715_n_1781803663065.jpg";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="w-full px-4 md:px-8 flex h-16 items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img src={logo} alt="RG Medicare Centre" className="h-10 w-10 rounded-full object-cover" />
          <span className="text-base font-bold text-primary leading-tight hidden sm:block">
            RG Medicare<br /><span className="text-xs font-medium text-muted-foreground tracking-wide">Centre</span>
          </span>
        </Link>

        {/* Desktop Nav – centred */}
        <nav className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${location === "/" ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
          >
            Home
          </Link>
          <a href="/#services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Services
          </a>
          <a href="/#doctors" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Doctors
          </a>
          <a href="/#reviews" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Reviews
          </a>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Emergency number */}
          <a
            href="tel:+918750571633"
            className="hidden lg:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="font-medium">+91 87505 71633</span>
          </a>

          {/* Book button */}
          <Link
            href="/book"
            className="hidden sm:inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Book Appointment
          </Link>

          {/* Staff Portal */}
          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-primary/30 px-3 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span className="hidden sm:block">Staff Portal</span>
          </Link>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden h-9 w-9 flex items-center justify-center rounded-md border text-muted-foreground hover:text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-background px-4 py-4 space-y-2">
          <a href="/" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-muted" onClick={() => setOpen(false)}>Home</a>
          <a href="/#services" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-muted" onClick={() => setOpen(false)}>Services</a>
          <a href="/#doctors" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-muted" onClick={() => setOpen(false)}>Doctors</a>
          <a href="/#reviews" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-muted" onClick={() => setOpen(false)}>Reviews</a>
          <div className="pt-2 border-t space-y-2">
            <a href="/book" className="flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground" onClick={() => setOpen(false)}>
              Book Appointment
            </a>
            <a href="/login" className="flex items-center gap-2 rounded-md border border-primary/30 px-3 py-2 text-sm font-medium text-primary" onClick={() => setOpen(false)}>
              <LogIn className="h-4 w-4" /> Staff Portal
            </a>
            <a href="tel:+918750571633" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" /> +91 87505 71633
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
