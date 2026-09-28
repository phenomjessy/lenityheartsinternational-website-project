import { Link } from "react-router-dom";
import { BookOpen, Hammer, Wallet, TrendingUp, Users, Search, Handshake, CheckCircle2, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const stages = [
  { icon: BookOpen, title: "Learn", text: "Participants acquire practical and market-relevant skills." },
  { icon: Hammer, title: "Apply", text: "Participants practise their skills and learn how to turn them into useful products or services." },
  { icon: Wallet, title: "Earn", text: "Participants learn entrepreneurship, financial literacy, marketing and pricing to turn skills into income." },
  { icon: TrendingUp, title: "Thrive", text: "Mentorship, follow-up and opportunity linkages help participants sustain and grow their economic activities." },
];

const areas = [
  "Practical skills development",
  "Entrepreneurship and financial literacy",
  "Practical application of skills",
  "Mentorship and follow-up",
  "Employment and market linkages",
  "Income-generating opportunities",
  "Economic self-reliance",
];

const skills = ["Digital skills", "Tailoring", "Hairdressing", "Baking & food processing", "Crafts", "Agribusiness", "Photography", "Graphic design", "Technical skills", "Other locally relevant skills"];

const beneficiaries = [
  "Youth, particularly unemployed and underemployed young people",
  "People with limited access to skills-development opportunities",
  "Economically vulnerable community members",
  "People interested in using practical skills for employment or income generation",
];

const approach = [
  { icon: Search, title: "Start with the community", text: "The initiative begins with a community needs and opportunity assessment before selecting training areas." },
  { icon: Users, title: "Manageable cohorts", text: "SEE works with community-based cohorts that are small enough to give each participant real attention." },
  { icon: Handshake, title: "Grow through partnership", text: "The initiative grows gradually with volunteer trainers, mentors, businesses, training institutions and other stakeholders." },
];

const outcomes = [
  "Participants gain practical, market-relevant skills",
  "More young people turn skills into products, services and income",
  "Improved financial literacy and small-business know-how",
  "Stronger links between participants, mentors and local markets",
  "Greater economic self-reliance within households and communities",
];

const SeeProgram = () => (
  <section id="see" className="py-20 bg-background scroll-mt-24">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="text-center space-y-5 max-w-3xl mx-auto">
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
            ECONOMIC EMPOWERMENT PROGRAM
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary">SEE — Skills for Economic Empowerment</h2>
          <p className="text-xl font-semibold text-secondary italic">Learn. Apply. Earn. Thrive.</p>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Through SEE, LHI equips youth and other economically vulnerable community members with practical,
            market-relevant skills and supports them to turn those skills into sustainable livelihoods and
            income-generating opportunities.
          </p>
          <blockquote className="border-l-4 border-secondary bg-muted/40 rounded-r-lg p-5 text-left text-foreground/80 italic">
            SEE goes beyond skills training. It creates a pathway from learning practical skills to applying them,
            generating income, and building greater economic self-reliance.
          </blockquote>
        </div>

        {/* Transformation model */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-primary text-center mb-8">The SEE Transformation Model</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stages.map((s, i) => (
              <Card key={s.title} className="relative border-secondary/20 hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="text-xs font-bold text-muted-foreground mb-2">STEP {i + 1}</div>
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <s.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h4 className="font-bold text-xl mb-2 text-primary uppercase">{s.title}</h4>
                  <p className="text-sm text-foreground/70">{s.text}</p>
                </CardContent>
                {i < stages.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-secondary z-10" />
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Areas + beneficiaries */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-primary mb-5">Key Project Areas</h3>
              <ul className="space-y-3">
                {areas.map((a) => (
                  <li key={a} className="flex gap-3 text-foreground/80">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />{a}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground mt-6 mb-3">Potential and expanding skill areas include:</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="text-xs bg-muted text-foreground/80 px-3 py-1 rounded-full">{s}</span>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-primary mb-5">Who SEE Supports</h3>
              <ul className="space-y-3">
                {beneficiaries.map((b) => (
                  <li key={b} className="flex gap-3 text-foreground/80">
                    <Users className="w-5 h-5 text-secondary shrink-0 mt-0.5" />{b}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* How it works */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-primary text-center mb-8">How the Initiative Works</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {approach.map((a) => (
              <Card key={a.title} className="border-border">
                <CardContent className="p-6">
                  <a.icon className="w-8 h-8 text-secondary mb-3" />
                  <h4 className="font-bold text-lg mb-2">{a.title}</h4>
                  <p className="text-sm text-foreground/70">{a.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Outcomes */}
        <Card className="border-secondary/20 bg-muted/30">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-secondary mb-5">Expected Impact</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-foreground/80">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />{o}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary text-primary-foreground p-10 text-center space-y-5">
          <h3 className="text-3xl font-bold">Help Us Build Pathways to Self-Reliance</h3>
          <p className="max-w-2xl mx-auto text-primary-foreground/90">
            Trainers, mentors, businesses and institutions can all play a part in SEE.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild variant="secondary" size="lg">
              <a href="mailto:lenityheartsinternational@gmail.com?subject=Partnering%20with%20SEE">Partner With Us</a>
            </Button>
            <Button asChild size="lg" className="bg-background text-primary hover:bg-background/90">
              <Link to="/get-involved">Get Involved</Link>
            </Button>
          </div>
          <p className="italic font-semibold">We Rise by Lifting Others.</p>
        </div>
      </div>
    </div>
  </section>
);

export default SeeProgram;
