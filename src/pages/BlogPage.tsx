import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Calendar, User } from "lucide-react";

const BlogPage = () => {
  const articles = [
    {
      id: 1,
      title: "Empowering Communities: The Journey of Lenity Hearts International",
      excerpt: "In a world where challenges such as unequal access to quality education, healthcare, and economic opportunities persist, the need for sustainable community empowerment has never been greater.",
      author: "Ssekyewa Jessy Kavuma",
      date: "February 2, 2025",
      slug: "empowering-communities-journey",
      content: `
        <h2>Introduction</h2>
        <p>In a world where challenges such as unequal access to quality education, healthcare, and economic opportunities persist, the need for sustainable community empowerment has never been greater. At Lenity Hearts International, our passion stems from the belief that every individual deserves a chance to thrive. Guided by our motto, "We rise by lifting others," we are dedicated to creating a ripple effect of positive change within communities.</p>

        <h2>The Root of Our Journey</h2>
        <p>The idea behind Lenity Hearts International was born out of personal experiences and observations of how communities struggle with systemic barriers. Witnessing the disparities in education and healthcare access first-hand inspired me to act. I envisioned an organization where collaboration, transparency, and respect are at the forefront—an organization that not only addresses immediate needs but also lays the foundation for long-term development.</p>

        <h2>Our Mission and Vision</h2>
        <p>Our mission is clear: to empower communities and ensure that everyone has access to quality education, healthcare, and sustainable livelihoods. We focus on:</p>
        <ul>
          <li><strong>Education:</strong> Providing resources, mentorship, and support to learners and educators alike.</li>
          <li><strong>Healthcare:</strong> Promoting access to essential services and health education.</li>
          <li><strong>Sustainable Development:</strong> Encouraging eco-friendly practices and economic opportunities that uplift entire communities.</li>
        </ul>

        <h2>Core Pillars of Our Work</h2>
        <h3>1. Community Engagement</h3>
        <p>We believe that sustainable change begins with listening. By engaging directly with community members, we identify their unique challenges and co-create solutions that are both practical and impactful.</p>

        <h3>2. Transparency and Accountability</h3>
        <p>Trust is the foundation of any successful initiative. We maintain open communication with our stakeholders, ensuring every resource is used effectively and responsibly.</p>

        <h3>3. Collaboration</h3>
        <p>No single organization can address all challenges alone. We partner with local leaders, government agencies, and international organizations to amplify our impact.</p>

        <h3>4. Empowerment Through Education</h3>
        <p>Education is a powerful tool for transformation. From supporting girls in schools to providing professional development for teachers, we ensure that education reaches those who need it most.</p>

        <h2>Programs and Initiatives</h2>
        <h3>Girls' Education Support</h3>
        <p>We provide scholarships, mentorship, and sanitary products to ensure girls remain in school and achieve their full potential.</p>

        <h3>Teacher Training and Development</h3>
        <p>Equipping educators with modern teaching methods and resources to improve learning outcomes.</p>

        <h3>Environmental Conservation</h3>
        <p>Through tree-planting campaigns and waste management programs, we promote sustainability and environmental stewardship.</p>

        <h3>Healthcare Outreach</h3>
        <p>Offering medical camps, health education, and support for underserved communities.</p>

        <h2>Challenges We Face</h2>
        <p>Like many grassroots organizations, we encounter challenges such as limited funding, logistical constraints, and changing community needs. However, these obstacles fuel our determination to innovate and adapt.</p>

        <h2>Success Stories</h2>
        <p>Every smile, every child who stays in school, and every community member who gains access to healthcare is a success story. These moments remind us why we do what we do and inspire us to keep moving forward.</p>

        <h2>Looking Ahead</h2>
        <p>The journey of Lenity Hearts International is just beginning. We envision a future where:</p>
        <ul>
          <li>Every child has access to quality education.</li>
          <li>Communities are empowered to sustain themselves economically.</li>
          <li>Healthcare is accessible to all, regardless of socio-economic status.</li>
          <li>Environmental conservation becomes a shared responsibility.</li>
        </ul>

        <h2>How You Can Get Involved</h2>
        <p>Change is a collective effort. Whether through donations, volunteering, or simply spreading the word, your support can make a difference. Together, we can create a world where everyone has the opportunity to thrive.</p>

        <h2>Conclusion</h2>
        <p>At Lenity Hearts International, we are more than an organization—we are a movement. A movement rooted in compassion, driven by action, and sustained by the belief that when we rise, we lift others with us. Join us on this journey, and let's empower communities together.</p>
      `
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Articles & Stories
            </h1>
            <p className="text-xl text-center text-muted-foreground max-w-2xl mx-auto">
              Read about our journey, impact, and the communities we serve
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{article.title}</CardTitle>
                    <CardDescription className="line-clamp-3">
                      {article.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <Link 
                      to={`/blog/${article.slug}`}
                      className="text-primary hover:underline font-medium"
                    >
                      Read More →
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
