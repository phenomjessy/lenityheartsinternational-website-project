import { Heart, HandHeart, Handshake, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const GetInvolved = () => {
  const ways = [
    {
      icon: Heart,
      title: "Donate",
      description:
        "Your financial support helps us expand our programs and reach more communities in need.",
      action: "Make a Donation",
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      icon: HandHeart,
      title: "Volunteer",
      description:
        "Join our passionate team of volunteers and make a direct impact in communities across Africa.",
      action: "Become a Volunteer",
      color: "text-secondary",
      bg: "bg-secondary/10",
    },
    {
      icon: Handshake,
      title: "Partner With Us",
      description:
        "Collaborate with us through corporate partnerships, grants, or joint initiatives.",
      action: "Explore Partnerships",
      color: "text-primary",
      bg: "bg-primary/10",
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="get-involved" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Get Involved
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              There are many ways you can support our mission and make a lasting impact
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ways.map((way, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-all hover:-translate-y-2 border-border"
              >
                <CardContent className="p-8 text-center">
                  <div className={`w-20 h-20 ${way.bg} rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <way.icon className={`w-10 h-10 ${way.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{way.title}</h3>
                  <p className="text-foreground/80 mb-6 leading-relaxed">
                    {way.description}
                  </p>
                  <Button
                    onClick={scrollToContact}
                    className={`w-full ${
                      index === 0
                        ? "bg-accent hover:bg-accent/90"
                        : index === 1
                        ? "bg-secondary hover:bg-secondary/90"
                        : "bg-primary hover:bg-primary/90"
                    }`}
                  >
                    {way.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center space-y-4">
            <p className="text-lg text-muted-foreground">
              Ready to make a difference? Contact us today:
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a 
                href="mailto:lenityheartsinternational@gmail.com" 
                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span className="text-sm">lenityheartsinternational@gmail.com</span>
              </a>
              <div className="flex items-center gap-4">
                <a 
                  href="tel:+256784686120" 
                  className="flex items-center gap-2 text-foreground hover:text-secondary transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-sm">+256 784 686 120</span>
                </a>
                <span className="text-muted-foreground">/</span>
                <a 
                  href="tel:+256759489853" 
                  className="flex items-center gap-2 text-foreground hover:text-secondary transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-sm">+256 759 489 853</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
