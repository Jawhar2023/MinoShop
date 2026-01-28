import { MapPin, Clock, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LocationSection() {
  const mapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.788955030842!2d10.5900!3d35.7257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fdf5007b2c92df%3A0xa7a34d86c804c0db!2sMinoshop!5e0!3m2!1sen!2stn!4v1706374800000!5m2!1sen!2stn";
  const directionsUrl =
    "https://www.google.com/maps/place/Minoshop/@35.7260643,10.5925498,171m/data=!3m1!1e3!4m10!1m2!2m1!1sMinoshop!3m6!1s0x12fdf5007b2c92df:0xa7a34d86c804c0db!8m2!3d35.7256797!4d10.5921659!15sCghNaW5vc2hvcJIBBXN0b3Jl4AEA!16s%2Fg%2F11yryr7tt0?entry=ttu";

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-primary-soft/10 to-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Map */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-elevated aspect-[4/3] bg-muted">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Minoshop Location - M'saken, Tunisia"
              className="absolute inset-0"
            />
          </div>

          {/* Right - Info */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
              Visit Our Store
            </span>
            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Find Us in{" "}
              <span className="text-gradient-primary">M'saken</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Come visit our magical store and discover the perfect items for your little ones. We can't wait to meet you!
            </p>

            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4 p-4 bg-primary-soft/50 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-foreground mb-1">Address</h4>
                  <p className="text-muted-foreground">PHGR+7VF, Route C100e<br />M'saken 4070, Sousse, Tunisia</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-secondary-soft/50 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-foreground mb-1">Opening Hours</h4>
                  <p className="text-muted-foreground">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p className="text-muted-foreground">Sunday: Closed</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-mint-soft/50 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-mint flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-mint-foreground" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-foreground mb-1">Contact</h4>
                  <a href="tel:+21673000000" className="text-muted-foreground hover:text-primary transition-colors">
                    +216 73 000 000
                  </a>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button asChild variant="hero" size="lg">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                <Navigation className="w-5 h-5" />
                Get Directions
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
