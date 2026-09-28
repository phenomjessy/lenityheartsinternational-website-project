import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { Leaf, Heart, Target, Users, BookOpen, TreePine } from "lucide-react";
import treePlantingChildren from "@/assets/tree-planting-children.jpg";
import mhasiGirls from "@/assets/mhasi-girls.jpg";
import MhasiUpdates from "@/components/MhasiUpdates";
import SeeProgram from "@/components/SeeProgram";

const ProgramsPage = () => {
  const heiFeatures = [
    {
      icon: TreePine,
      title: "Sustainable Nutrition",
      description: "Planting fruit-bearing trees to combat malnutrition in schools"
    },
    {
      icon: Leaf,
      title: "Climate Action",
      description: "Addressing environmental challenges through tree planting initiatives"
    },
    {
      icon: BookOpen,
      title: "Environmental Education",
      description: "Training students in sustainable practices and environmental stewardship"
    },
    {
      icon: Users,
      title: "Community Engagement",
      description: "Empowering communities through hands-on participation and leadership"
    }
  ];

  const menstrualHealthFeatures = [
    {
      icon: Heart,
      title: "Dignity & Health",
      description: "Providing sanitary products to keep girls in school during menstruation"
    },
    {
      icon: Users,
      title: "Health Education",
      description: "Comprehensive education on menstrual health and hygiene management"
    },
    {
      icon: Target,
      title: "Breaking Barriers",
      description: "Eliminating stigma and barriers to education for young women"
    },
    {
      icon: BookOpen,
      title: "School Retention",
      description: "Ensuring girls don't miss school days due to lack of sanitary products"
    }
  ];

  return (
    <div className="min-h-screen">
      <SEO title="Our Programs - Lenity Hearts International" description="Explore our programs: Hearts for the Earth Initiative (HEI), education support, menstrual health, and community empowerment across Uganda." path="/programs" />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Programs</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            High-impact initiatives creating lasting change in communities
          </p>
        </div>
      </section>

      {/* Hearts for the Earth Initiative */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="order-2 md:order-1">
                <img
                  src={treePlantingChildren}
                  alt="Children planting trees through Hearts for the Earth Initiative"
                  className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
                />
              </div>
              <div className="order-1 md:order-2 space-y-6">
                <div className="inline-block bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-semibold">
                  FLAGSHIP PROGRAM
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-secondary">
                  Hearts for the Earth Initiative (HEI)
                </h2>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Our flagship fruit tree planting program launched to address the dual challenges 
                  of malnutrition and climate change in schools across Uganda. Through HEI, we plant 
                  fruit-bearing trees in schools, providing sustainable nutrition sources while 
                  simultaneously combating environmental degradation.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  This youth-led, community-driven initiative empowers students with hands-on 
                  environmental education and leadership training. By engaging students directly 
                  in the planting and maintenance process, we cultivate the next generation of 
                  environmental stewards.
                </p>
              </div>
            </div>

            {/* HEI Features */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {heiFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-all hover:-translate-y-1 border-secondary/20"
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-foreground/70">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Program Impact */}
            <Card className="mt-12 border-secondary/20 bg-muted/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-secondary mb-6">Program Impact</h3>
                <div className="grid sm:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-secondary mb-2">100+</div>
                    <p className="text-foreground/70">Trees Planted</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-secondary mb-2">6+</div>
                    <p className="text-foreground/70">Schools Reached</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-secondary mb-2">200+</div>
                    <p className="text-foreground/70">Students Impacted</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Menstrual Health Initiative */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-6">
                <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold">
                  EMPOWERMENT PROGRAM
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-accent">
                  Menstrual Health Initiative
                </h2>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Recognizing that lack of access to menstrual hygiene products is a significant 
                  barrier to girls' education, our Menstrual Health Initiative provides sanitary 
                  pads and comprehensive health education to girls in vulnerable communities.
                </p>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  This program ensures that girls can attend school with dignity and confidence 
                  during their menstrual periods, preventing school absenteeism and supporting 
                  their educational journey. We combine product distribution with health education 
                  to break stigmas and promote proper menstrual hygiene management.
                </p>
                <Button asChild className="bg-mhasi text-mhasi-foreground hover:bg-mhasi/90">
                  <a href="#mhasi-updates">View MHASI 2026 Updates</a>
                </Button>

              </div>
              <div>
                <img
                  src={mhasiGirls}
                  alt="Girls receiving sanitary pads through Menstrual Health Initiative"
                  className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
                />
              </div>
            </div>

            {/* Menstrual Health Features */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menstrualHealthFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-all hover:-translate-y-1 border-accent/20"
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-foreground/70">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Program Impact */}
            <Card className="mt-12 border-accent/20 bg-background">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-accent mb-6">Program Impact</h3>
                <div className="grid sm:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">35+</div>
                    <p className="text-foreground/70">Girls Supported</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">80%</div>
                    <p className="text-foreground/70">School Attendance Rate</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">10+</div>
                    <p className="text-foreground/70">Communities Reached</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* MHASI 2026 Project Updates */}
            <MhasiUpdates />
          </div>
        </div>
      </section>

      <SeeProgram />

      <Footer />
    </div>
  );
};

export default ProgramsPage;
