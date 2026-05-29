import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import DonationForm from "@/components/DonationForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, School, HandHeart, Mail, Phone } from "lucide-react";

const GetInvolvedPage = () => {
  return (
    <div className="min-h-screen">
      <SEO title="Get Involved - Lenity Hearts International" description="Volunteer, partner, or donate to support Lenity Hearts International's mission to empower communities across Uganda." path="/get-involved" />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get Involved</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Join us in creating lasting change. Your support transforms communities.
          </p>
        </div>
      </section>

      {/* Ways to Get Involved */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-20">
            
            {/* Volunteer */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center">
                    <HandHeart className="w-8 h-8 text-secondary" />
                  </div>
                  <h2 className="text-4xl font-bold text-secondary">Volunteer</h2>
                </div>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Join our passionate team of volunteers and make a direct impact in communities 
                  across Africa. Whether you're a student, professional, or community advocate, 
                  there's a place for you in our volunteer network.
                </p>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">Volunteer Opportunities:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">Field Programs: Participate in tree planting, educational workshops, and community outreach</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">Skills-Based Volunteering: Contribute your expertise in marketing, design, writing, or tech</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">Youth Leadership: Help mentor and train the next generation of changemakers</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">Event Support: Assist with fundraising campaigns and community events</span>
                    </li>
                  </ul>
                </div>
              </div>
              <Card className="border-secondary/20 shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-secondary">Ready to Volunteer?</h3>
                  <p className="text-foreground/80 mb-6">
                    Fill out our volunteer interest form and we'll get in touch with upcoming opportunities.
                  </p>
                  <div className="space-y-4">
                    <Button 
                      className="w-full bg-secondary hover:bg-secondary/90" 
                      size="lg"
                      asChild
                    >
                      <a href="https://forms.gle/AoCMkNr7xcnEngNb9" target="_blank" rel="noopener noreferrer">
                        <Mail className="mr-2 w-5 h-5" />
                        Express Interest
                      </a>
                    </Button>
                    <div className="text-sm text-center text-muted-foreground space-y-1">
                      <p>Or contact us:</p>
                      <p>
                        <a href="mailto:lenityheartsinternational@gmail.com" className="hover:text-secondary transition-colors">
                          lenityheartsinternational@gmail.com
                        </a>
                      </p>
                      <p>
                        <a href="tel:+256784686120" className="hover:text-secondary transition-colors">
                          +256 784 686 120
                        </a>
                        {" / "}
                        <a href="tel:+256759489853" className="hover:text-secondary transition-colors">
                          +256 759 489 853
                        </a>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* School Partnership */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <Card className="border-primary/20 shadow-xl md:order-2">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-primary">Partner Your School</h3>
                  <p className="text-foreground/80 mb-6">
                    Bring our transformative programs to your school community.
                  </p>
                  <div className="space-y-4">
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90" 
                      size="lg"
                      asChild
                    >
                      <a href="mailto:lenityheartsinternational@gmail.com?subject=School%20Partnership%20Inquiry&body=Hello%20Lenity%20Hearts%20International%2C%0A%0AI%20am%20interested%20in%20learning%20more%20about%20partnering%20with%20your%20organization.%0A%0ASchool%20Name%3A%20%0ALocation%3A%20%0AContact%20Person%3A%20%0A%0APlease%20share%20more%20information%20about%20your%20school%20partnership%20programs.%0A%0AThank%20you!">
                        <School className="mr-2 w-5 h-5" />
                        Request Partnership Info
                      </a>
                    </Button>
                    <div className="text-sm text-center text-muted-foreground space-y-1">
                      <p>Or contact us:</p>
                      <p>
                        <a href="mailto:lenityheartsinternational@gmail.com" className="hover:text-primary transition-colors">
                          lenityheartsinternational@gmail.com
                        </a>
                      </p>
                      <p>
                        <a href="tel:+256784686120" className="hover:text-primary transition-colors">
                          +256 784 686 120
                        </a>
                        {" / "}
                        <a href="tel:+256759489853" className="hover:text-primary transition-colors">
                          +256 759 489 853
                        </a>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="space-y-6 md:order-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <School className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-4xl font-bold text-primary">School Partnership</h2>
                </div>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Partner with us to bring the Hearts for the Earth Initiative and Menstrual Health 
                  Initiative to your school. Our programs are designed to integrate seamlessly with 
                  your curriculum while providing tangible benefits to your students and community.
                </p>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">Partnership Benefits:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">Free fruit tree seedlings and planting support for your school compound</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">Environmental education workshops and student leadership training</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">Menstrual health education and product support for female students</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80">Community engagement opportunities and recognition</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Support/Donate */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-accent" />
                  </div>
                  <h2 className="text-4xl font-bold text-accent">Support Our Work</h2>
                </div>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  Your financial support enables us to expand our programs and reach more communities 
                  in need. Every contribution, no matter the size, makes a meaningful difference in 
                  the lives of children, youth, and families.
                </p>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">Ways to Support:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80"><strong>One-Time Donation:</strong> Make an immediate impact with a single gift</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80"><strong>Monthly Giving:</strong> Provide sustained support as a monthly partner</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80"><strong>Corporate Sponsorship:</strong> Partner through your company's CSR initiatives</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground/80"><strong>Grants & Foundations:</strong> Support us through institutional funding</span>
                    </li>
                  </ul>
                </div>
                <Card className="bg-accent/5 border-accent/20">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-lg mb-2">Your Impact</h4>
                    <ul className="space-y-2 text-sm text-foreground/80">
                      <li>• $50 provides sanitary products for 5 girls for 6 months</li>
                      <li>• $100 plants 50 fruit trees in a school</li>
                      <li>• $500 funds environmental training for 100 students</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
              <Card className="border-accent/20 shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-accent">Make a Donation</h3>
                  <p className="text-foreground/80 mb-6">
                    Fill out the form below and we'll guide you through the donation process.
                  </p>
                  <DonationForm />
                  <div className="text-center space-y-2 mt-6 pt-4 border-t border-accent/10">
                    <p className="text-sm text-muted-foreground">Or contact us directly:</p>
                    <p className="text-sm font-medium">
                      <a href="mailto:lenityheartsinternational@gmail.com" className="hover:text-accent transition-colors">
                        lenityheartsinternational@gmail.com
                      </a>
                    </p>
                    <p className="text-sm font-medium">
                      <a href="tel:+256784686120" className="hover:text-accent transition-colors">
                        +256 784 686 120
                      </a>
                      {" / "}
                      <a href="tel:+256759489853" className="hover:text-accent transition-colors">
                        +256 759 489 853
                      </a>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Have Questions?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            We'd love to hear from you. Reach out to discuss how you can get involved.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="mailto:lenityheartsinternational@gmail.com" className="flex items-center gap-2 hover:text-white/80 transition-colors">
              <Mail className="w-5 h-5" />
              <span>lenityheartsinternational@gmail.com</span>
            </a>
            <div className="flex items-center gap-4">
              <a href="tel:+256784686120" className="flex items-center gap-2 hover:text-white/80 transition-colors">
                <Phone className="w-5 h-5" />
                <span>+256 784 686 120</span>
              </a>
              <span>/</span>
              <a href="tel:+256759489853" className="flex items-center gap-2 hover:text-white/80 transition-colors">
                <Phone className="w-5 h-5" />
                <span>+256 759 489 853</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GetInvolvedPage;
