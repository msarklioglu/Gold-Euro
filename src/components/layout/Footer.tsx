import * as React from "react";
import Link from "next/link";
import { Gem, MapPin, Phone, MessageCircle } from "lucide-react";
import { NAVIGATION, CONTACT_INFO } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Gem className="w-5 h-5 text-primary" />
              </div>
              <span className="font-playfair text-xl font-bold tracking-tight text-foreground">
                Altın<span className="text-primary font-medium">Vitrin</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed text-sm">
              En seçkin tasarımlarla, altın ve mücevheratın zamansız şıklığını sizlerle buluşturuyoruz.
            </p>
          </div>

          {/* Hızlı Bağlantılar */}
          <div>
            <h3 className="font-semibold text-foreground mb-6 font-playfair tracking-wide">Hızlı Bağlantılar</h3>
            <ul className="flex flex-col gap-4">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link 
                    href={item.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h3 className="font-semibold text-foreground mb-6 font-playfair tracking-wide">İletişim</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-1 text-primary shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <MessageCircle className="w-4 h-4 text-primary shrink-0" />
                <span>WhatsApp Hattımız</span>
              </li>
            </ul>
          </div>

          {/* Saatler */}
          <div>
            <h3 className="font-semibold text-foreground mb-6 font-playfair tracking-wide">Çalışma Saatleri</h3>
            <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
              <li className="flex justify-between items-center pb-2 border-b border-border/50">
                <span>Pazartesi - Cuma</span>
                <span className="text-foreground font-medium">09:00 - 19:00</span>
              </li>
              <li className="flex justify-between items-center pb-2 border-b border-border/50">
                <span>Cumartesi</span>
                <span className="text-foreground font-medium">09:00 - 18:00</span>
              </li>
              <li className="flex justify-between items-center pb-2 border-b border-border/50">
                <span>Pazar</span>
                <span className="text-primary font-medium">Kapalı</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} AltınVitrin. Tüm hakları saklıdır.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors">Gizlilik Politikası</Link>
            <Link href="#" className="hover:text-primary transition-colors">Kullanım Şartları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
