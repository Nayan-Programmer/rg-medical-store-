import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { useListDoctors } from "@workspace/api-client-react";
import {
  Clock, Phone, Shield, Activity, HeartPulse, Star,
  Microscope, Baby, Bone, Stethoscope, ArrowRight, MapPin, Award
} from "lucide-react";
import doctorAnkit from "@assets/image_1781801985045.png";
import doctorHimani from "@assets/image_1781802022708.png";

const DOCTOR_PHOTOS: Record<string, string> = {
  "Dr. Himani Agrawal": doctorHimani,
  "Dr. Ankit Gupta": doctorAnkit,
};

const REVIEWS = [
  {
    name: "Shweta Sharma",
    rating: 5,
    time: "1 month ago",
    text: "I had a great experience with Dr. Himani. The moment we walked in, she greeted us with a gentle smile that immediately made me feel comfortable. She explains everything so clearly and takes the time to answer every question.",
    avatar: "SS",
  },
  {
    name: "Nikhil Bansal",
    rating: 5,
    time: "3 months ago",
    text: "We had a very good experience at RG Medicare Centre. The nursery care for my baby was excellent. The doctors and nursing staff were very caring, attentive, and supportive throughout the treatment. The environment was clean and hygienic.",
    avatar: "NB",
  },
  {
    name: "Pradeep Kumar",
    rating: 5,
    time: "2 months ago",
    text: "Dr. Ankit is very experienced and patient. He diagnosed my knee problem accurately and the treatment worked perfectly. The clinic is well maintained and the staff is always helpful. Highly recommended!",
    avatar: "PK",
  },
  {
    name: "Sunita Devi",
    rating: 5,
    time: "5 months ago",
    text: "Excellent service at RG Medicare Centre. Dr. Himani is very knowledgeable and takes personal interest in every patient. My whole family is treated here and we trust her completely for all our medical needs.",
    avatar: "SD",
  },
];

const SERVICES = [
  { icon: HeartPulse, title: "General Medicine", desc: "Comprehensive diagnosis and treatment for common illnesses, fever, infections and chronic conditions." },
  { icon: Bone, title: "Orthopedics & Surgery", desc: "Expert care for joint, bone, and muscle conditions including knee, back, and sports injuries." },
  { icon: Baby, title: "Gynaecology & Obstetrics", desc: "Complete women's health services — antenatal care, delivery, and gynaecological treatments." },
  { icon: Microscope, title: "Pathology & Lab", desc: "In-house laboratory for blood tests, urine analysis, and other essential diagnostics." },
  { icon: Shield, title: "Preventive Care", desc: "Routine health checkups, vaccinations, and wellness screenings for all ages." },
  { icon: Activity, title: "Emergency Care", desc: "24×7 emergency medical care with experienced doctors always on call." },
];

const STATS = [
  { value: "5000+", label: "Patients Served" },
  { value: "4.9★", label: "Google Rating" },
  { value: "24×7", label: "Emergency Care" },
  { value: "10+", label: "Years of Trust" },
];

export default function Home() {
  const { data: doctors } = useListDoctors();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ─── Hero ─── */}
        <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-foreground">
          {/* Video background */}
          <video
            className="absolute inset-0 w-full h-full object-cover opacity-30"
            src="/hero-video.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />

          <div className="container relative z-10 py-24">
            <div className="max-w-2xl space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/20 px-4 py-1.5 text-sm text-primary-foreground/90 backdrop-blur">
                <Clock className="h-4 w-4" /> Open 24 Hours · Shahdara, Delhi
              </div>

              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.08]">
                Compassionate<br />
                <span className="text-primary">Care,</span><br />
                Clinical<br />Excellence.
              </h1>

              <p className="text-lg text-white/70 max-w-lg">
                RG Medicare Centre is Shahdara's most trusted neighbourhood hospital.
                Our dedicated specialists provide world-class medical attention around the clock.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/book"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-md bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:scale-105"
                >
                  Book Appointment <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="tel:+918750571633"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" /> +91 87505 71633
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Stats ─── */}
        <section className="bg-primary">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-primary-foreground/10">
              {STATS.map((s, i) => (
                <div key={i} className="py-8 px-6 text-center">
                  <p className="text-3xl md:text-4xl font-bold text-primary-foreground">{s.value}</p>
                  <p className="text-sm text-primary-foreground/70 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Services ─── */}
        <section id="services" className="py-20 bg-background">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">What We Offer</p>
              <h2 className="text-4xl font-bold mb-4">Our Medical Services</h2>
              <p className="text-muted-foreground">
                Comprehensive healthcare solutions under one roof, designed to support you at every stage of life.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, i) => (
                <div
                  key={i}
                  className="group rounded-xl border bg-card p-6 hover:border-primary hover:shadow-lg transition-all duration-300"
                >
                  <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Doctors ─── */}
        <section id="doctors" className="py-20 bg-muted/50">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Our Team</p>
              <h2 className="text-4xl font-bold mb-4">Meet Our Specialists</h2>
              <p className="text-muted-foreground">
                Our experienced team of medical professionals is dedicated to your well-being.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {(doctors ?? [
                { id: 1, name: "Dr. Himani Agrawal", specialization: "Gynaecologist & Obstetrician" },
                { id: 2, name: "Dr. Ankit Gupta", specialization: "Paediatrician & Child Specialist" },
              ]).map((doctor) => {
                const photo = DOCTOR_PHOTOS[doctor.name];
                return (
                  <Card key={doctor.id} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-0">
                      <div className="flex flex-col sm:flex-row">
                        {/* Photo */}
                        <div className="sm:w-48 h-56 sm:h-auto overflow-hidden bg-muted shrink-0">
                          {photo ? (
                            <img
                              src={photo}
                              alt={doctor.name}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
                              <Stethoscope className="h-16 w-16" />
                            </div>
                          )}
                        </div>
                        {/* Info */}
                        <div className="flex-1 p-6 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Award className="h-4 w-4 text-primary" />
                              <span className="text-xs font-medium text-primary uppercase tracking-wide">Specialist</span>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-1">{doctor.name}</h3>
                            <p className="text-sm text-muted-foreground mb-4">{doctor.specialization}</p>
                            <div className="flex gap-1 mb-4">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                          </div>
                          <Link
                            href={`/book?doctor=${encodeURIComponent(doctor.name)}`}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                          >
                            Book Consultation <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── Google Reviews ─── */}
        <section id="reviews" className="py-20 bg-background">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 mb-4">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="text-sm font-semibold text-muted-foreground">Google Reviews</span>
              </div>
              <div className="flex items-center justify-center gap-2 mb-3">
                {[1,2,3,4,5].map(s => <Star key={s} className="h-6 w-6 fill-amber-400 text-amber-400" />)}
                <span className="text-2xl font-bold ml-2">4.9</span>
              </div>
              <h2 className="text-4xl font-bold mb-4">What Our Patients Say</h2>
              <p className="text-muted-foreground">Real experiences from real patients — read what the community says about us.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {REVIEWS.map((r, i) => (
                <div key={i} className="rounded-xl border bg-card p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">
                      {r.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">{r.name}</p>
                      <p className="text-xs text-muted-foreground">{r.time}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`h-3.5 w-3.5 ${s <= r.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}`} />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{r.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Location + CTA ─── */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Map embed */}
              <div className="rounded-xl overflow-hidden shadow-lg h-72 bg-muted border">
                <iframe
                  title="RG Medicare Centre Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.5!2d77.305!3d28.666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRG+Medicare+Centre!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Find Us</p>
                  <h2 className="text-3xl font-bold mb-4">Visit RG Medicare Centre</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 text-primary h-9 w-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">7/13, Karkari Rd, East Rohtas Nagar</p>
                      <p className="text-sm text-muted-foreground">Vishwas Nagar, Shahdara, Delhi 110032</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary h-9 w-9 rounded-lg flex items-center justify-center shrink-0">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">+91 87505 71633</p>
                      <p className="text-sm text-muted-foreground">Available 24×7</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary h-9 w-9 rounded-lg flex items-center justify-center shrink-0">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Open 24 Hours</p>
                      <p className="text-sm text-muted-foreground">Monday – Sunday, all year</p>
                    </div>
                  </div>
                </div>
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Book an Appointment <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
