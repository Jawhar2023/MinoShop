import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const phoneNumber = "+21600000000"; // Replace with actual number
  const message = encodeURIComponent("Hello! I'm interested in your products at Minoshop.");
  
  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float group"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
      
      {/* Tooltip */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2 bg-foreground text-background px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Chat with us!
      </div>
    </a>
  );
}
