import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import {
  ArrowLeft,
  Calendar,
  Facebook,
  Linkedin,
  Twitter,
  Link2,
  Heart,
  Users,
  Handshake,
  Mail,
} from "lucide-react";
import mhasiGirls from "@/assets/mhasi-girls.jpg";

const ARTICLE_URL =
  "https://lenityheartsinternational-website-project.lovable.app/mhasi-updates/mhasi-2026-official-launch";
const TITLE = "MHASI 2026 Official Launch";

const MhasiLaunchUpdatePage = () => {
  const gallery = [
    { src: mhasiGirls, caption: "MHASI beneficiaries during a previous menstrual health outreach" },
    { src: mhasiGirls, caption: "Volunteers preparing dignity packs ahead of the 2026 campaign" },
    { src: mhasiGirls, caption: "Community sessions that inspired the MHASI 2026 objectives" },
  ];

  const share = (network: "facebook" | "twitter" | "linkedin") => {
    const url = encodeURIComponent(ARTICLE_URL);
    const text = encodeURIComponent(TITLE);
    const links = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    };
    window.open(links[network], "_blank", "noopener,noreferrer");
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(ARTICLE_URL);
    toast({ title: "Link copied", description: "Share this update with your network." });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="MHASI 2026 Official Launch - Lenity Hearts International"
        description="Lenity Hearts International officially launched the Menstrual Health Awareness and Support Initiative (MHASI) 2026 in a virtual meeting held on 1 May 2026."
        path="/mhasi-updates/mhasi-2026-official-launch"
        type="article"
      />
      <Navbar />
      <main className="flex-grow pt-20">
        <article>
          {/* Featured image */}
          <div className="relative h-[320px] md:h-[460px] w-full overflow-hidden">
            <img
              src={mhasiGirls}
              alt="Girls supported through the Menstrual Health Awareness and Support Initiative"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0">
              <div className="container mx-auto px-4 pb-8 max-w-4xl">
                <span className="inline-block bg-mhasi text-mhasi-foreground px-3 py-1 rounded-full text-xs font-semibold tracking-wide mb-4">
                  MHASI 2026 · PROJECT UPDATE
                </span>
                <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
                  MHASI 2026 Official Launch
                </h1>
                <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
                  <Calendar className="h-4 w-4" />
                  <span>1 May 2026</span>
                </div>
              </div>
            </div>
          </div>

          <div className="container mx-auto px-4 max-w-4xl py-10">
            <Button variant="ghost" asChild className="mb-8 -ml-3">
              <Link to="/mhasi-updates">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to MHASI Updates
              </Link>
            </Button>

            <p className="text-sm text-muted-foreground mb-8 italic">
              Featured image: girls supported through our menstrual health work in Kampala, Uganda.
            </p>

            <div className="prose prose-lg max-w-none dark:prose-invert">
              <p className="text-xl text-foreground/80 leading-relaxed">
                Lenity Hearts International has officially launched the{" "}
                <strong>Menstrual Health Awareness and Support Initiative (MHASI) 2026</strong>, marking the
                start of a year-long campaign to advance menstrual health awareness, dignity and support in
                our communities. The launch took place during a virtual meeting held on{" "}
                <strong>1 May 2026</strong>, bringing together our team, new members, volunteers and partners.
              </p>

              <h2>A Virtual Gathering With Purpose</h2>
              <p>
                The virtual launch meeting created space for connection and clarity. Participants joined from
                different communities, united by a shared commitment to ensure that no girl or woman is held
                back by menstruation. During the meeting, we:
              </p>
              <ul>
                <li>Welcomed new members and volunteers into the Lenity Hearts family.</li>
                <li>Introduced Lenity Hearts International, our mission and our guiding motto, "We rise by lifting others."</li>
                <li>Officially launched MHASI 2026.</li>
                <li>Shared the campaign objectives, planned activities and expectations for the year.</li>
                <li>Encouraged every participant to become an ambassador for menstrual health awareness.</li>
              </ul>
            </div>

            {/* Inline image with caption */}
            <figure className="my-10">
              <img
                src={mhasiGirls}
                alt="Participants of the MHASI 2026 virtual launch meeting"
                className="w-full rounded-lg shadow-lg object-cover max-h-[460px]"
                loading="lazy"
              />
              <figcaption className="text-sm text-muted-foreground mt-3 text-center">
                Members and volunteers came together virtually on 1 May 2026 to launch MHASI 2026.
              </figcaption>
            </figure>

            <div className="prose prose-lg max-w-none dark:prose-invert">
              <h2>What the Campaign Will Focus On</h2>
              <p>
                MHASI 2026 is built around six connected areas of work, designed to create both immediate
                support and lasting change:
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 my-8">
              {[
                {
                  title: "Educational Awareness",
                  text: "Accurate, age-appropriate menstrual health education for girls, boys, parents and teachers.",
                },
                {
                  title: "Breaking Menstrual Stigma",
                  text: "Open conversations that replace silence and shame with knowledge and confidence.",
                },
                {
                  title: "Sharing Real Stories",
                  text: "Amplifying lived experiences so that girls and women see themselves reflected and supported.",
                },
                {
                  title: "Community Engagement",
                  text: "Working directly with schools, families and local leaders to reach those most in need.",
                },
                {
                  title: "Partnerships & Collaboration",
                  text: "Joining forces with organisations, health workers and institutions to widen our reach.",
                },
                {
                  title: "Menstrual Hygiene Day & Beyond",
                  text: "Activities leading up to Menstrual Hygiene Day and continuing throughout the year.",
                },
              ].map((item) => (
                <Card key={item.title} className="border-mhasi/20">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2 text-mhasi">{item.title}</h3>
                    <p className="text-sm text-foreground/70">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="prose prose-lg max-w-none dark:prose-invert">
              <h2>Ambassadors for Change</h2>
              <p>
                One of the strongest outcomes of the launch meeting was the call for participants to step
                forward as ambassadors. Ambassadors carry the message of menstrual health into their schools,
                workplaces, faith communities and neighbourhoods — making awareness a shared responsibility
                rather than a single organisation's effort.
              </p>

              <h2>Join the Campaign</h2>
              <p>
                MHASI 2026 has begun, and there is a place in it for everyone. Follow the campaign, take part
                in our activities, share your story, and partner with Lenity Hearts International as we work
                towards communities where menstruation is met with dignity, understanding and support.
              </p>
            </div>

            {/* Gallery */}
            <section className="mt-14">
              <h2 className="text-2xl font-bold mb-2">Launch Meeting Gallery</h2>
              <p className="text-muted-foreground mb-6">
                Moments from the MHASI 2026 launch and the work that led up to it.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {gallery.map((image, index) => (
                  <Dialog key={index}>
                    <DialogTrigger asChild>
                      <figure className="cursor-pointer group">
                        <div className="overflow-hidden rounded-lg aspect-square">
                          <img
                            src={image.src}
                            alt={image.caption}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <figcaption className="text-xs text-muted-foreground mt-2">{image.caption}</figcaption>
                      </figure>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl p-0 overflow-hidden">
                      <img src={image.src} alt={image.caption} className="w-full h-auto" />
                      <p className="p-4 text-center text-sm text-muted-foreground">{image.caption}</p>
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            </section>

            {/* Share */}
            <section className="mt-14 pt-8 border-t">
              <h2 className="text-lg font-semibold mb-4">Share this update</h2>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="icon" aria-label="Share on Facebook" onClick={() => share("facebook")}>
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" aria-label="Share on X" onClick={() => share("twitter")}>
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" aria-label="Share on LinkedIn" onClick={() => share("linkedin")}>
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" aria-label="Copy article link" onClick={copyLink}>
                  <Link2 className="h-4 w-4" />
                </Button>
              </div>
            </section>

            {/* CTAs */}
            <section className="mt-12 rounded-lg bg-mhasi-soft p-8">
              <h2 className="text-2xl font-bold mb-2">Be part of MHASI 2026</h2>
              <p className="text-foreground/70 mb-6">
                Whether you share your story, volunteer your time or partner with us, your support moves this
                campaign forward.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="bg-mhasi text-mhasi-foreground hover:bg-mhasi/90">
                  <a href="mailto:lenityheartsinternational@gmail.com?subject=MHASI%202026%20-%20My%20Story">
                    <Heart className="mr-2 h-4 w-4" />
                    Share Your Story
                  </a>
                </Button>
                <Button asChild variant="secondary">
                  <Link to="/get-involved">
                    <Users className="mr-2 h-4 w-4" />
                    Become a Volunteer
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/get-involved">
                    <Handshake className="mr-2 h-4 w-4" />
                    Partner With Us
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <a href="mailto:lenityheartsinternational@gmail.com?subject=MHASI%202026%20Enquiry">
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Us
                  </a>
                </Button>
              </div>
            </section>

            <div className="mt-10">
              <Button variant="ghost" asChild className="-ml-3">
                <Link to="/mhasi-updates">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to MHASI Updates
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default MhasiLaunchUpdatePage;
