import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Heart, Users, Award, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-16">
            <span className="text-6xl mb-6 block animate-float-slow">🧸</span>
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-foreground mb-6">
              About <span className="text-gradient-primary">Minoshop</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Your trusted destination for premium kids' products in M'saken, Tunisia.
            </p>
          </div>

          {/* Story */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-soft to-secondary-soft rounded-[3rem] rotate-3" />
              <div className="relative bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-elevated">
                <h2 className="text-2xl lg:text-3xl font-heading font-bold text-foreground mb-4">
                  Our Story
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Minoshop was born from a simple dream: to create a magical place where parents can find the very best for their little ones. We believe that childhood should be filled with wonder, joy, and quality products that nurture growth and happiness.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Located in the heart of M'saken, we've been serving families with love and dedication, carefully selecting each product to ensure it meets our high standards of quality, safety, and delight.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Heart, title: "Made with Love", desc: "Every product chosen with care" },
                { icon: Users, title: "Family First", desc: "Supporting local families" },
                { icon: Award, title: "Premium Quality", desc: "Only the best for kids" },
                { icon: Sparkles, title: "Pure Magic", desc: "Creating happy moments" },
              ].map((item, i) => (
                <div key={i} className="bg-gradient-to-br from-primary-soft/50 to-secondary-soft/50 rounded-3xl p-6 text-center hover:-translate-y-2 transition-transform duration-300">
                  <item.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                  <h3 className="font-heading font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mission */}
          <div className="bg-gradient-to-br from-primary-soft via-accent-soft to-secondary-soft rounded-[2rem] p-8 lg:p-16 text-center">
            <h2 className="text-2xl lg:text-4xl font-heading font-bold text-foreground mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              To bring joy to every child and peace of mind to every parent by providing a curated selection of high-quality toys, baby care products, and adorable clothes – all at prices that make happiness accessible to every family.
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
