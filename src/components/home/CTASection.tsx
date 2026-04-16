import * as React from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MessageSquare, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80 -z-10" />
      
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold font-playfair mb-6 text-foreground">
          Hayalinizdeki Tasarıma <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Birlikte Hayat Verelim</span>
        </h2>
        
        <p className="text-xl text-muted-foreground mb-10 pb-4 max-w-2xl mx-auto leading-relaxed">
          Koleksiyonumuzdaki ürünler hakkında bilgi almak veya tamamen size özel bir tasarım yaptırmak için uzman ekibimizle şimdi iletişime geçin.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "h-14 px-8 text-base bg-[#25D366] hover:bg-[#20bd5a] text-white")}>
              <MessageSquare className="mr-2 h-5 w-5" />
              WhatsApp'tan Ulaşın
          </Link>
          <Link href={`tel:${CONTACT_INFO.phone}`} className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-14 px-8 text-base border-primary/20 hover:bg-primary/5 hover:text-foreground")}>
              <Phone className="mr-2 h-5 w-5" />
              Bizi Arayın
          </Link>
        </div>
      </div>
    </section>
  );
}
