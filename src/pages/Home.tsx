import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  HeartPulse,
  Megaphone,
  Users,
  Venus,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import SEO from "@/components/SEO";
import heroImage from "@/assets/hero-image.jpg";
import heiTreePlanting from "@/assets/hei-tree-planting.jpg";

const communityAreas = [
  {
    icon: Users,
    title: "Community Engagement",
    description: "We listen, learn and work with local people to identify needs and shape practical responses.",
  },
  {
    icon: BookOpen,
    title: "Education & Awareness",
    description: "We share knowledge and support learning that helps people make informed choices.",
  },
  {
    icon: HeartPulse,
    title: "Youth Empowerment",
    description: "We create space for young people to participate, develop skills and contribute to their communities.",
  },
  {
    icon: Venus,
    title: "Women & Vulnerable Groups",
    description: "We support dignity, inclusion and opportunity for women and vulnerable community members.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Livelihoods & Economic Empowerment",
    description: "We encourage practical skills, entrepreneurship and sustainable ways for families to build resilience.",
  },
  {
    icon: Megaphone,
    title: "Advocacy & Community Mobilisation",
    description: "We bring people together around shared concerns and locally driven action.",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Lenity Hearts International | Building Stronger Communities, Together"
        description="A community-focused organisation working with communities to create practical solutions through participation, empowerment and locally driven action."
        path="/"
      />
      <Navbar />

      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Children learning together in their community"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-secondary/55" />
        </div>

        <div className="container relative z-10 mx-auto px-4 pt-20 text-primary-foreground">
          <div className="max-w-4xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-primary-foreground/85">
              Lenity Hearts International
            </p>
            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Building Stronger Communities, Together.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-primary-foreground/90 md:text-2xl">
              Lenity Hearts International works with communities to create practical solutions, empower
              people and build healthier, educated, economically empowered and self-reliant communities.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
                <Link to="/programs">
                  Explore Our Work <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/70 bg-background/10 text-primary-foreground hover:bg-background hover:text-primary"
                asChild
              >
                <Link to="/get-involved">Get Involved</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">Our approach</p>
              <h2 className="text-4xl font-bold text-primary md:text-5xl">Community First. Sustainable Impact.</h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-foreground/80">
              <p>
                Real change begins with people and communities. At Lenity Hearts International, we work
                alongside communities to understand local challenges, support locally driven solutions and
                create opportunities for people to thrive.
              </p>
              <p>
                We believe sustainable change starts from within communities, through participation,
                empowerment, collaboration and locally driven action.
              </p>
              <p className="font-semibold text-primary">We Rise by Lifting Others.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">Community impact</p>
              <h2 className="text-4xl font-bold text-primary md:text-5xl">How We Work With Communities</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Our community work focuses on practical areas that strengthen wellbeing, participation and
                self-reliance, while growing responsibly in response to local needs.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {communityAreas.map((area) => (
                <Card key={area.title} className="border-border shadow-sm transition-shadow hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-secondary/10">
                      <area.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-primary">{area.title}</h3>
                    <p className="leading-relaxed text-foreground/75">{area.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
            <img
              src={heiTreePlanting}
              alt="Children taking part in a community tree-planting activity"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-lg"
            />
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">Community action</p>
              <h2 className="text-4xl font-bold text-primary md:text-5xl">Work That Starts With Local Needs</h2>
              <p className="mt-6 text-lg leading-relaxed text-foreground/80">
                Through our initiatives, we engage young people, women, families and vulnerable community
                members. We work with local stakeholders to identify needs and develop practical solutions in
                health, education, livelihoods, skills development and environmental responsibility.
              </p>
              <Button className="mt-8 bg-secondary text-secondary-foreground hover:bg-secondary/90" size="lg" asChild>
                <Link to="/programs">Explore Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl border-l-4 border-secondary pl-7 md:pl-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">Our Next Chapter</p>
            <h2 className="text-3xl font-bold md:text-4xl">Building from the community level</h2>
            <p className="mt-5 max-w-4xl text-lg leading-relaxed text-primary-foreground/85">
              LHI is building its future from the community level. Our approach is simple: start where we are,
              listen to communities, work with the resources available, create meaningful impact, learn, and
              grow responsibly.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-4xl font-bold text-primary md:text-5xl">Lift Communities With Us</h2>
            <p className="mt-5 text-xl text-foreground/75">
              Volunteer, partner or support community-led action that responds to real needs.
            </p>
            <Button size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <Link to="/get-involved">Get Involved</Link>
            </Button>
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default Home;