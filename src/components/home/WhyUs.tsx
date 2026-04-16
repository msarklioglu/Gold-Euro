import * as React from "react";
import { ShieldCheck, Gem, Clock, Award } from "lucide-react";

const FEATURES = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Güvenilir Alışveriş",
    description: "Yılların getirdiği tecrübe ve şeffaf hizmet anlayışıyla %100 müşteri memnuniyeti."
  },
  {
    icon: <Gem className="w-8 h-8 text-primary" />,
    title: "Birinci Sınıf İşçilik",
    description: "Usta ellerden çıkan, her detayı özenle düşünülmüş kusursuz tasarımlar."
  },
  {
    icon: <Award className="w-8 h-8 text-primary" />,
    title: "Sertifikalı Ürünler",
    description: "Tüm mücevherlerimiz kalite ve orijinallik sertifikasıyla birlikte teslim edilir."
  },
  {
    icon: <Clock className="w-8 h-8 text-primary" />,
    title: "Ömür Boyu Bakım",
    description: "Bizden aldığınız tüm ürünlerde ücretsiz bakım ve parlatma garantisi."
  }
];

export function WhyUs() {
  return (
    <section className="py-24 bg-background border-y border-border/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-4 text-foreground">Neden AltınVitrin?</h2>
          <p className="text-muted-foreground text-lg">
            Sadece bir takı değil, nesilden nesile aktarılacak bir miras sunuyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 rounded-2xl bg-muted/50 border border-border/50 hover:border-primary/20 transition-colors">
              <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mb-6 shadow-sm border border-border/50">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
