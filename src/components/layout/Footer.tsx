import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold mb-4">RG Medicare Centre</h3>
            <p className="text-primary-foreground/80 text-sm max-w-xs mb-4">
              Providing compassionate, world-class healthcare to the Shahdara community. Open 24 hours a day, 7 days a week.
            </p>
            <p className="text-primary-foreground/90 font-medium">4.9 Stars Rating</p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <address className="not-italic text-sm text-primary-foreground/80 space-y-2">
              <p>7/13, Karkari Rd, East Rohtas Nagar</p>
              <p>Vishwas Nagar, Shahdara</p>
              <p>Delhi, 110032</p>
              <p className="pt-2 font-medium text-primary-foreground text-base">+91 87505 71633</p>
            </address>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/book" className="hover:text-white transition-colors">Book Appointment</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Staff Portal</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} RG Medicare Centre. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
