import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin } from "lucide-react";
import jessyPhoto from "@/assets/jessy.jpg";
import mosesPhoto from "@/assets/moses.jpg";

const TeamPage = () => {
  const teamMembers = [
    {
      name: "Ssekyewa Jessy",
      role: "Co-Founder & Executive Director",
      bio: "Jessy is an educator, community leader, and advocate for social transformation. With a background in Education (Mathematics & Geography), he has dedicated his work to empowering young people, supporting girls in schools, and promoting environmental conservation. Jessy believes in leadership rooted in compassion and service, and he continues to guide Lenity Hearts International with a strong commitment to transparency, collaboration, and growth. His vision is simple but powerful — when one person rises, a community rises with them.",
      email: "jessy@lenityhearts.org",
      linkedin: "https://www.linkedin.com/in/ssekyewa-jessy-20a4b0206/",
      photo: jessyPhoto
    },
    {
      name: "Muwanguzi Moses",
      role: "Co-Founder & Secretary General",
      bio: "Moses is a farmer, leader, procurement professional, and strong supporter of sustainable development. He is deeply passionate about environment protection and community empowerment. At Lenity Hearts International, he ensures coordination, communication, and organizational structure within the team. Beyond leadership, Moses is a sportsman and entrepreneur with a heart for service and youth development. He believes that change begins when people are willing to step forward and take responsibility for their communities.",
      email: "moses@lenityhearts.org",
      photo: mosesPhoto
    },
    {
      name: "Nabibisi Racheal",
      role: "Co-Founder & Treasurer",
      bio: "Racheal holds a Bachelor's Degree in Arts with Education from Makerere University and is a professional teacher. She is passionate about children's welfare, women empowerment, and strengthening community well-being. As the organization's Treasurer, she maintains financial accountability and ensures transparency in all resource management. She also oversees welfare and support systems during community activities. Racheal values dignity, respect, and professionalism — and she brings warmth, clarity, and structure to the work we do.",
      email: "racheal@lenityhearts.org"
    },
    {
      name: "Elizabeth Namugerwa",
      role: "Co-Founder & Advisor",
      bio: "Elizabeth is a co-founder and advisor at Lenity Hearts International, with a strong passion for community transformation, women and children empowerment, and economic development. She is known for her brilliance, determination, and hardworking nature, bringing thoughtful insight and guidance to the organization's programs and strategic direction. Through her advisory role, Elizabeth supports initiatives that promote sustainable livelihoods, social inclusion, and long-term community impact, driven by her belief in empowering people to build better futures for themselves and their communities.",
      email: "elizabeth@lenityhearts.org"
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO title="Our Team - Lenity Hearts International" description="Meet the Lenity Hearts International leaders working alongside communities with compassion, accountability and locally grounded action." path="/team" />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Team</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Meet the passionate individuals driving positive change
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-4">Leadership Team</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our dedicated team combines expertise, passion, and commitment to drive our mission forward
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <Card key={index} className="hover:shadow-xl transition-shadow border-border">
                  <CardContent className="p-8">
                    {/* Profile Image */}
                    <div className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden">
                      {member.photo ? (
                        <img 
                          src={member.photo} 
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                          <span className="text-4xl font-bold text-white">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="text-center mb-4">
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {member.name}
                      </h3>
                      <p className="text-primary font-semibold mb-4">{member.role}</p>
                    </div>
                    
                    <p className="text-foreground/80 text-sm leading-relaxed mb-6">
                      {member.bio}
                    </p>
                    
                    <div className="flex justify-center gap-4">
                      <a
                        href={`mailto:${member.email}`}
                        className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors"
                      >
                        <Mail className="w-5 h-5 text-primary" />
                      </a>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors"
                        >
                          <Linkedin className="w-5 h-5 text-primary" />
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Become a Member */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-primary mb-6">Become a Member</h2>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              Join Lenity Hearts International as a member and be part of a community dedicated 
              to empowering lives through education, environmental conservation, and sustainable development. 
              Together, we can create lasting change.
            </p>
            <a
              href="https://forms.gle/iYtmfEG7q2q3J7M28"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              Apply for Membership
            </a>
            <div className="mt-8 space-y-2">
              <p className="text-foreground/70">
                Have questions? Contact us at:
              </p>
              <p className="text-lg">
                <a href="mailto:lenityheartsinternational@gmail.com" className="text-primary hover:underline font-semibold">
                  lenityheartsinternational@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TeamPage;
