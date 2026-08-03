import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { Calendar, CheckCircle2, ArrowRight, Heart, Users, Handshake } from "lucide-react";
import mhasiGirls from "@/assets/mhasi-girls.jpg";

type MhasiUpdate = {
  title: string;
  date: string;
  body: string[];
  highlights: string[];
  comingUp?: string[];
  gallery?: { src: string; caption?: string }[];
  videoUrl?: string;
};

const updates: MhasiUpdate[] = [
  {
    title: "🚀 Official Launch of MHASI 2026",
    date: "1 May 2026",
    body: [
      "Lenity Hearts International officially launched the Menstrual Health Awareness and Support Initiative (MHASI 2026) through a virtual meeting that brought together volunteers, supporters, and community members.",
      "During the session, participants were introduced to the vision of the initiative, its objectives, planned activities, and opportunities to get involved. The launch marked the beginning of a campaign dedicated to promoting menstrual health awareness, challenging stigma, and creating safe spaces for meaningful conversations.",
    ],
    highlights: [
      "Official virtual launch completed",
      "New volunteers welcomed",
      "Campaign roadmap presented",
      "Community engagement initiated",
      "Advocacy campaign officially underway",
    ],
    comingUp: [
      "Weekly awareness posts",
      "Myth vs Fact series",
      "Real Stories campaign",
      "Community engagement",
      "Menstrual Hygiene Day activities",
      "Partnership outreach",
    ],
    gallery: [
      { src: mhasiGirls, caption: "Girls supported through our menstrual health work" },
      { src: mhasiGirls, caption: "Awareness and education sessions in the community" },
      { src: mhasiGirls, caption: "Volunteers preparing for the MHASI 2026 campaign" },
    ],
  },
];

const MhasiUpdates = () => {
  return (
    <div id="mhasi-updates" className="mt-20 scroll-mt-24">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block bg-mhasi/10 text-mhasi px-4 py-2 rounded-full text-sm font-semibold mb-4">
          PROJECT UPDATES
        </span>
        <h3 className="text-3xl md:text-4xl font-bold mb-4">MHASI 2026 Updates</h3>
        <p className="text-lg text-foreground/70">
          Follow our journey as we work to break the silence around menstrual health through awareness,
          education, advocacy, and community engagement.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative border-l-2 border-mhasi/25 pl-6 md:pl-10 space-y-12">
        {updates.map((update) => (
          <div key={update.title} className="relative">
            <span className="absolute -left-[31px] md:-left-[47px] top-2 w-4 h-4 rounded-full bg-mhasi ring-4 ring-mhasi/20" />

            <Card className="border-mhasi/20">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="h-4 w-4 text-mhasi" />
                  <span>{update.date}</span>
                </div>
                <h4 className="text-2xl font-bold mb-4">{update.title}</h4>

                <div className="space-y-4">
                  {update.body.map((paragraph, index) => (
                    <p key={index} className="text-foreground/80 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {update.gallery && (
                  <div className="mt-8">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {update.gallery.map((image, index) => (
                        <Dialog key={index}>
                          <DialogTrigger asChild>
                            <figure className="cursor-pointer group m-0">
                              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                                <img
                                  src={image.src}
                                  alt={image.caption ?? update.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              </div>
                              {image.caption && (
                                <figcaption className="text-xs text-muted-foreground mt-2">
                                  {image.caption}
                                </figcaption>
                              )}
                            </figure>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl p-0 overflow-hidden">
                            <img src={image.src} alt={image.caption ?? update.title} className="w-full h-auto" />
                            {image.caption && (
                              <p className="p-4 text-center text-sm text-muted-foreground">{image.caption}</p>
                            )}
                          </DialogContent>
                        </Dialog>
                      ))}
                    </div>
                  </div>
                )}

                {update.videoUrl && (
                  <div className="mt-8 aspect-video overflow-hidden rounded-lg">
                    <iframe
                      src={update.videoUrl}
                      title={`${update.title} video`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                <div className="mt-8">
                  <h5 className="font-semibold mb-4">Activity Highlights</h5>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {update.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-start gap-2 rounded-lg bg-mhasi-soft p-4 text-sm font-medium"
                      >
                        <CheckCircle2 className="h-4 w-4 text-mhasi mt-0.5 shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {update.comingUp && (
                  <div className="mt-8 rounded-lg border border-mhasi/20 p-6">
                    <h5 className="font-semibold mb-4">Coming Up Next</h5>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {update.comingUp.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                          <ArrowRight className="h-4 w-4 text-mhasi shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {/* Follow Our Journey CTA */}
      <Card className="mt-12 border-mhasi/20 bg-mhasi-soft">
        <CardContent className="p-8">
          <h4 className="text-2xl font-bold mb-3">Follow Our Journey</h4>
          <p className="text-foreground/75 mb-6 max-w-3xl">
            As MHASI 2026 continues, we'll regularly share campaign milestones, stories, photos, and community
            activities. Stay connected to see the impact we're creating together.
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
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MhasiUpdates;
