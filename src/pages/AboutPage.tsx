import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Eye, Sparkles, CheckCircle2 } from "lucide-react";

const AboutPage = () => {
  const values = [
    {
      icon: Sparkles,
      title: "Integrity",
      description: "We uphold honesty and ethical standards in all we do"
    },
    {
      icon: Target,
      title: "Respect",
      description: "We honor every individual's dignity and worth"
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "We operate with openness and accountability"
    },
    {
      icon: Heart,
      title: "Compassion",
      description: "We act with empathy and care for all people"
    }
  ];

  const objectives = [
    "To empower women, men and children and other vulnerable populations",
    "To collaborate with government agencies, business and other stakeholders to address societal challenges",
    "To conduct research and provide evidence-based solutions to address social and economic problems",
    "To mobilize resources for programs of women, children and youth irrespective of age, tribe, race or religion",
    "To promote innovations from community members that will provide solutions to challenges in their communities for social and economic development"
  ];

  return (
    <div className="min-h-screen">
      <SEO title="About Us - Lenity Hearts International" description="Learn about Lenity Hearts International, a youth-led NGO in Kampala, Uganda empowering communities through education, environment, and equity." path="/about" />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Building a better future through community-driven solutions
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-8 text-center">Our Story</h2>
            <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
              <p>
                At Lenity Hearts International, we believe that sustainable change is rooted in 
                community-driven solutions that honor the dignity, diversity, and potential of all 
                individuals. We are committed to fostering a culture of collaboration, innovation, 
                and empowerment that enables communities to address their unique challenges and 
                harness their strengths.
              </p>
              <p>
                Grounded in the values of Integrity, Respect, Transparency, and Compassion, we 
                recognize that collective well-being is essential for individual success, and our 
                efforts focus on creating equitable access to education, healthcare, and economic 
                opportunities.
              </p>
              <p>
                By engaging with governments, businesses, and community members, we aim to inspire 
                a new generation of leaders and innovators who will champion solutions for Africa's 
                most pressing challenges. Our commitment to inclusivity ensures that no one is left 
                behind, regardless of age, gender, race, or background.
              </p>
              <p>
                Through research, capacity building, and high-impact programs, we strive to create 
                a legacy of sustainable development that not only uplifts individuals and families 
                but also strengthens communities across Africa and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <Eye className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-3xl font-bold text-primary">Our Vision</h3>
                  </div>
                  <p className="text-foreground/80 text-lg leading-relaxed">
                    To foster a community where every individual has access to quality 
                    education, healthcare, and sustainable economic opportunities.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-secondary/20 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center">
                      <Target className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-3xl font-bold text-secondary">Our Mission</h3>
                  </div>
                  <p className="text-foreground/80 text-lg leading-relaxed">
                    To promote empowerment and sustainable development through community 
                    collaboration, capacity building and awareness by providing high-impact 
                    projects and programs.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                These principles guide everything we do and shape our impact
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="text-center hover:shadow-lg transition-all hover:-translate-y-1 border-border"
                >
                  <CardContent className="p-8">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <value.icon className="w-10 h-10 text-primary" />
                    </div>
                    <h4 className="font-bold text-xl mb-3">{value.title}</h4>
                    <p className="text-foreground/70">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Goal */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-primary mb-6">Our Goal</h2>
            <p className="text-xl text-foreground/80 leading-relaxed">
              To make a positive impact and improve the overall well-being of individuals 
              and communities worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">
              Our Objectives
            </h2>
            <div className="space-y-6">
              {objectives.map((objective, index) => (
                <Card key={index} className="border-border hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                      <p className="text-foreground/80 text-lg">{objective}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
