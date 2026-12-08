import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import {
  Compass,
  ExternalLink,
  MapPin,
  Mountain,
  Trees,
  Waves,
} from "lucide-react";

const destinations = [
  {
    title: "Kawah Putih Ciwidey",
    desc: "Danau kawah vulkanik dengan air berwarna putih kehijauan yang dikelilingi hutan pegunungan sejuk di Bandung Selatan.",
    tags: ["Jawa Barat", "Pegunungan", "Alam"],
    icon: Mountain,
  },
  {
    title: "Kepulauan Raja Ampat",
    desc: "Surga bahari di Papua Barat Daya dengan gugusan pulau karst, air jernih, dan keanekaragaman terumbu karang terbaik.",
    tags: ["Papua Barat Daya", "Bahari", "Snorkeling"],
    icon: Waves,
  },
  {
    title: "Taman Nasional Komodo",
    desc: "Kawasan konservasi kelas dunia yang menghadirkan padang sabana eksotis, pantai pasir merah muda, dan habitat asli komodo.",
    tags: ["NTT", "Konservasi", "Petualangan"],
    icon: Trees,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-sky-500/30">
      {/* Efek Spotlight ala Aceternity UI */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="#38bdf8"
      />

      {/* Navbar */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <Compass className="w-5 h-5 text-sky-400" />
            <span>
              KatalogWisata<span className="text-sky-400">.id</span>
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Jelajah Peta
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-20 space-y-20">
        <section className="text-center max-w-2xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Katalog Wisata Nusantara Modern &amp; Interaktif
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Temukan destinasi wisata alam, bahari, dan konservasi terbaik di
            Indonesia dalam balutan antarmuka modern berbasis Next.js 16,
            shadcn/ui, dan animasi Motion.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold">
              Lihat Destinasi
            </Button>
            <Button
              variant="outline"
              className="border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
            >
              Rekomendasi Populer
            </Button>
          </div>
        </section>

        {/* Grid Destinasi Unggulan */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-100">
              Destinasi Unggulan
            </h2>
            <span className="text-xs text-slate-400">
              Hover kartu untuk melihat efek Motion
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destinations.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <AnimatedCard key={item.title} delay={idx * 0.1}>
                  <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full flex flex-col justify-between hover:border-sky-500/50 transition-colors">
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-3">
                        <IconComponent className="w-5 h-5 text-sky-400" />
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription className="text-slate-400 text-sm">
                        {item.desc}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="border-slate-700 text-slate-300 text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-between text-sky-400 hover:text-sky-300 hover:bg-slate-800/60"
                      >
                        Detail Destinasi
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}