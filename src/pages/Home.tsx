import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Leaf, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Newsletter from "@/components/Newsletter";
import SEO from "@/components/SEO";
import heroImage from "@/assets/hero-image.jpg";
import heiTreePlanting from "@/assets/hei-tree-planting.jpg";

const Home = () => {
  const focusAreas = [
    {
      icon: BookOpen,
      title: "Education",
      description: "Empowering communities through quality education and learning opportunities for all.",
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      icon: Leaf,
      title: "Environment",
      description: "Promoting sustainable practices and climate action through tree planting initiatives.",
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    {
      icon: Users,
      title: "Empowerment",
      description: "Building capacity and creating opportunities for women, youth, and vulnerable communities.",
      color: "text-accent",
      bg: "bg-accent/10"
    }
  ];

  return (
    <div className="min-h-screen">
      <SEO title="Lenity Hearts International - We Rise By Lifting Others" description="Youth-led NGO in Uganda empowering communities through education, environmental sustainability, and collaborative solutions across Africa." path="/" />
      <Navbar />
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Children learning in community"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/80" />
        </div>
        
        <div className="container mx-auto px-4 z-10 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Lenity Hearts International
          </h1>
          <p className="text-2xl md:text-3xl mb-8 font-light">
            We rise by lifting others.
          </p>
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white text-lg px-8 py-6"
            asChild
          >
            <Link to="/get-involved">Join Our Mission</Link>
          </Button>
        </div>
      </section>

      {/* Brief Introduction */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8">
              Who We Are
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Lenity Hearts International is a youth-led, community-driven organization dedicated to 
              making a positive impact and improving the overall well-being of individuals and communities 
              across Africa and beyond.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              We believe that sustainable change is rooted in community-driven solutions that honor the 
              dignity, diversity, and potential of all individuals. Through collaboration, innovation, and 
              empowerment, we create equitable access to education, healthcare, and economic opportunities.
            </p>
            <Button variant="outline" size="lg" className="mt-6" asChild>
              <Link to="/about">
                Learn More About Us <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-primary text-center mb-16">
              Our Focus Areas
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {focusAreas.map((area, index) => (
                <Card
                  key={index}
                  className="hover:shadow-xl transition-all hover:-translate-y-2 border-border"
                >
                  <CardContent className="p-8 text-center">
                    <div className={`w-20 h-20 ${area.bg} rounded-full flex items-center justify-center mx-auto mb-6`}>
                      <area.icon className={`w-10 h-10 ${area.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{area.title}</h3>
                    <p className="text-foreground/80 leading-relaxed">
                      {area.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Program */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                Featured Program
              </h2>
              <p className="text-lg text-muted-foreground">
                Making a lasting impact in communities
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-secondary">
                  Hearts for the Earth Initiative (HEI)
                </h3>
                <p className="text-foreground/80 leading-relaxed text-lg">
                  Our flagship fruit tree planting program addresses malnutrition and climate change 
                  in schools across Uganda. We empower students with hands-on environmental education 
                  while providing sustainable nutrition through fruit-bearing trees.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2" />
                    <p className="text-foreground/80">Combat malnutrition with sustainable food sources</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2" />
                    <p className="text-foreground/80">Address climate change through tree planting</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full mt-2" />
                    <p className="text-foreground/80">Provide environmental leadership training</p>
                  </div>
                </div>
                <Button className="bg-secondary hover:bg-secondary/90" size="lg" asChild>
                  <Link to="/programs">Explore All Programs</Link>
                </Button>
              </div>
              
              <div className="relative">
                <img
                  src={heiTreePlanting}
                  alt="Hearts for the Earth Initiative - children planting trees"
                  className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              How Can You Get Involved?
            </h2>
            <p className="text-xl mb-12 text-white/90 max-w-3xl mx-auto">
              Join us in making a difference. Your support helps us create lasting change in communities.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 h-auto py-6 text-lg"
                asChild
              >
                <Link to="/get-involved">Volunteer</Link>
              </Button>
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 h-auto py-6 text-lg"
                asChild
              >
                <Link to="/get-involved">Partner With Us</Link>
              </Button>
              <Button
                size="lg"
                className="bg-accent text-white hover:bg-accent/90 h-auto py-6 text-lg"
                asChild
              >
                <Link to="/get-involved">Donate</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />

      {/* Footer */}
      <footer className="bg-primary text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg mb-2">
            <strong>Lenity Hearts International</strong> • Kampala, Uganda
          </p>
          <p className="text-white/80 mb-4">
            lenityheartsinternational@gmail.com | +256 784 686 120
          </p>
          <div className="flex justify-center gap-4 mb-4">
            {/* Add social links here */}
          </div>
          <p className="text-white/70 italic">
            "We rise by lifting others."
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
