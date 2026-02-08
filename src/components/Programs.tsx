import { Sprout, GraduationCap, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Programs = () => {
  const programs = [
    {
      icon: Sprout,
      title: "Hearts for the Earth Initiative",
      description:
        "Our flagship fruit tree planting program in schools addresses malnutrition and climate change while teaching environmental stewardship.",
      highlights: [
        "Fruit tree planting in schools",
        "Climate change education",
        "Nutrition improvement",
        "Environmental sustainability",
      ],
    },
    {
      icon: GraduationCap,
      title: "Education Empowerment",
      description:
        "We provide access to quality education and menstrual health support, ensuring no child is left behind in their learning journey.",
      highlights: [
        "Educational materials support",
        "Menstrual health programs",
        "Student mentorship",
        "Learning resources",
      ],
    },
    {
      icon: Users,
      title: "Community Leadership",
      description:
        "Youth-led programs that build capacity, foster innovation, and empower communities to create lasting change.",
      highlights: [
        "Leadership training",
        "Community workshops",
        "Volunteer programs",
        "Capacity building",
      ],
    },
  ];

  return (
    <section id="programs" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Our Programs
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Transforming communities through education, environment, and empowerment
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-2 border-border"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                    <program.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-primary">
                    {program.title}
                  </h3>
                  <p className="text-foreground/80 mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  <ul className="space-y-2">
                    {program.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                        <span className="text-foreground/70">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
