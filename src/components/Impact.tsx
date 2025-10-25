import { TrendingUp, Users, TreePine, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Impact = () => {
  const metrics = [
    {
      icon: Users,
      value: "1000+",
      label: "Students Reached",
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: TreePine,
      value: "500+",
      label: "Trees Planted",
      color: "text-secondary",
      bg: "bg-secondary/10",
    },
    {
      icon: Award,
      value: "50+",
      label: "Youth Mentored",
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      icon: TrendingUp,
      value: "10+",
      label: "Partner Organizations",
      color: "text-primary",
      bg: "bg-primary/10",
    },
  ];

  return (
    <section id="impact" className="py-20 bg-gradient-to-br from-primary/5 via-secondary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Our Impact
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Making a difference, one community at a time
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {metrics.map((metric, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-xl transition-all hover:-translate-y-2 border-border"
              >
                <CardContent className="p-8">
                  <div className={`w-20 h-20 ${metric.bg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <metric.icon className={`w-10 h-10 ${metric.color}`} />
                  </div>
                  <div className={`text-4xl font-bold mb-2 ${metric.color}`}>
                    {metric.value}
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">
                    {metric.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-r from-primary to-secondary text-white border-0 shadow-2xl">
            <CardContent className="p-12 text-center">
              <h3 className="text-3xl font-bold mb-4">
                Together We Can Do More
              </h3>
              <p className="text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
                Our impact grows with every partnership, every volunteer, and every
                community member who joins our mission. Be part of the change.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Impact;
