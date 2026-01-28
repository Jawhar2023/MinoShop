import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, Mail, Navigation, Facebook } from "lucide-react";

export default function Contact() {
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=PHGR%2B7VF%2C+C100e%2C+M%27saken";

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-foreground mb-4">
              Get in Touch
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              We'd love to hear from you! Visit our store or reach out through any of the channels below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-card">
                <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-soft flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-foreground mb-1">Address</h4>
                      <p className="text-muted-foreground">PHGR+7VF, C100e, M'saken, Tunisia</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary-soft flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-foreground mb-1">Opening Hours</h4>
                      <p className="text-muted-foreground">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                      <p className="text-muted-foreground">Sunday: Closed</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-mint-soft flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-mint" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-foreground mb-1">Phone</h4>
                      <p className="text-muted-foreground">+216 XX XXX XXX</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gold-soft flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-foreground mb-1">Email</h4>
                      <p className="text-muted-foreground">hello@minoshop.tn</p>
                    </div>
                  </div>
                </div>

                {/* Social & Actions */}
                <div className="mt-8 pt-8 border-t border-border flex flex-wrap gap-4">
                  <Button asChild variant="hero" size="lg">
                    <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                      <Navigation className="w-5 h-5" />
                      Get Directions
                    </a>
                  </Button>
                  <Button asChild variant="glass" size="lg">
                    <a href="https://www.facebook.com/profile.php?id=100077163736522" target="_blank" rel="noopener noreferrer">
                      <Facebook className="w-5 h-5" />
                      Follow Us
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="relative rounded-3xl overflow-hidden shadow-elevated aspect-square lg:aspect-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.5!2d10.5!3d35.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDQyJzAwLjAiTiAxMMKwMzAnMDAuMCJF!5e0!3m2!1sen!2stn!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Minoshop Location"
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
