import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import mhasiGirls from "@/assets/mhasi-girls.jpg";

export const mhasiUpdates = [
  {
    slug: "mhasi-2026-official-launch",
    title: "MHASI 2026 Official Launch",
    date: "1 May 2026",
    excerpt:
      "Lenity Hearts International officially launched the Menstrual Health Awareness and Support Initiative (MHASI) 2026 in a virtual meeting that welcomed new members, volunteers and ambassadors.",
    image: mhasiGirls,
  },
];

const MhasiUpdatesPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="MHASI 2026 Updates - Lenity Hearts International"
        description="Project updates from the Menstrual Health Awareness and Support Initiative (MHASI) 2026 by Lenity Hearts International."
        path="/mhasi-updates"
      />
      <Navbar />
      <main className="flex-grow pt-20">
        <section className="py-16 bg-gradient-to-br from-primary/10 via-mhasi/10 to-secondary/10">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block bg-mhasi/10 text-mhasi px-4 py-2 rounded-full text-sm font-semibold mb-4">
              MHASI 2026
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">MHASI 2026 Updates</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Follow the progress of our Menstrual Health Awareness and Support Initiative
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
              {mhasiUpdates.map((update) => (
                <Card key={update.slug} className="overflow-hidden hover:shadow-lg transition-shadow border-mhasi/20">
                  <img src={update.image} alt={update.title} className="w-full h-48 object-cover" loading="lazy" />
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="h-4 w-4" />
                      <span>{update.date}</span>
                    </div>
                    <CardTitle>{update.title}</CardTitle>
                    <CardDescription className="line-clamp-3">{update.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="ghost" className="px-0 text-mhasi hover:text-mhasi">
                      <Link to={`/mhasi-updates/${update.slug}`}>
                        Read update <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MhasiUpdatesPage;
