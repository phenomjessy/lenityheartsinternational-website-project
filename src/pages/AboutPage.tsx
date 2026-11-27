import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Departments from "@/components/Departments";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Eye, Sparkles, CheckCircle2 } from "lucide-react";

const values = [
  { icon: Sparkles, title: "Integrity", description: "We uphold honesty and ethical standards in all we do." },
  { icon: Target, title: "Respect", description: "We honour every individual's dignity and worth." },
  { icon: Eye, title: "Transparency", description: "We operate with openness and accountability." },
  { icon: Heart, title: "Compassion", description: "We act with empathy and care for all people." },
];

const objectives = [
  "Empower young people and vulnerable community members through active participation and practical support.",
  "Improve access to health awareness, education and skills development.",
  "Strengthen economic opportunities through entrepreneurship, vocational skills and sustainable livelihoods.",
  "Support sustainable agriculture and poultry development that can improve community resilience.",
  "Work with local stakeholders to identify needs, mobilise communities and develop practical solutions.",
];

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="About Lenity Hearts Organisation | Growing From the Community"
        description="Learn how Lenity Hearts Organisation works alongside communities through participation, empowerment, collaboration and locally driven action."
        path="/about"
      />
      <Navbar />

      <section className="bg-gradient-to-r from-primary to-secondary pb-20 pt-32 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground/80">About LHO</p>
          <h1 className="text-5xl font-bold md:text-6xl">Growing From the Community</h1>
          <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-primary-foreground/90">
            Meaningful and sustainable change starts within communities, with local people actively involved
            in identifying challenges, developing solutions and creating lasting impact.
          </p>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl space-y-6 text-lg leading-relaxed text-foreground/80">
            <p className="text-2xl font-semibold leading-relaxed text-primary">
              Lenity Hearts Organisation is a community-focused organisation working with communities to
              create practical solutions to social and economic challenges.
            </p>
            <p>Lenity Hearts Organisation is committed to creating meaningful change by working closely with communities.</p>
            <p>
              Our approach is rooted in the belief that communities understand their challenges and should be
              actively involved in shaping the solutions. We therefore focus on community engagement,
              empowerment, education, health awareness, livelihoods and other practical initiatives that
              respond to local needs.
            </p>
            <p>
              Rather than pursuing growth for its own sake, we are building LHO from the community
              level—strengthening our foundation, learning from the people we serve, and developing programmes
              that can grow sustainably over time.
            </p>
            <p>
              Today, LHO is working to build stronger, healthier, more educated and economically empowered
              communities through collaboration, participation and locally driven solutions.
            </p>
            <p className="font-semibold text-primary">We Rise by Lifting Others.</p>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <Card className="border-primary/20 shadow-md">
              <CardContent className="p-8">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-md bg-primary/10">
                    <Eye className="h-7 w-7 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary">Our Vision</h2>
                </div>
                <p className="text-lg leading-relaxed text-foreground/80">
                  A healthy, educated, economically empowered and self-reliant generation of young people and communities.
                </p>
              </CardContent>
            </Card>
            <Card className="border-secondary/20 shadow-md">
              <CardContent className="p-8">
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-md bg-secondary/10">
                    <Target className="h-7 w-7 text-secondary" />
                  </div>
                  <h2 className="text-3xl font-bold text-secondary">Our Mission</h2>
                </div>
                <p className="text-lg leading-relaxed text-foreground/80">
                  To empower youth and vulnerable community members through improved access to health and
                  education, economic opportunities, sustainable agriculture and poultry development for
                  resilient and prosperous communities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <h2 className="text-4xl font-bold text-primary md:text-5xl">Our Core Values</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                These principles shape how we listen, collaborate and act with communities.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <Card key={value.title} className="border-border text-center transition-shadow hover:shadow-md">
                  <CardContent className="p-7">
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-md bg-primary/10">
                      <value.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold">{value.title}</h3>
                    <p className="text-foreground/70">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <h2 className="text-4xl font-bold text-primary">What Guides Our Work</h2>
              <p className="mt-4 text-lg text-muted-foreground">Practical priorities rooted in community needs.</p>
            </div>
            <div className="space-y-4">
              {objectives.map((objective) => (
                <div key={objective} className="flex items-start gap-4 border-b border-border py-5">
                  <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-secondary" />
                  <p className="text-lg leading-relaxed text-foreground/80">{objective}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Departments />

      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="text-2xl font-semibold">We are here. We are working with communities. We are learning, building and growing from the ground up.</p>
          <p className="mt-4 text-lg text-primary-foreground/80">We Rise by Lifting Others.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;