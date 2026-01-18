import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Calendar, User } from "lucide-react";

const MediaPage = () => {
  const articles = [
    {
      id: 2,
      title: "Volunteer of the Month - November 2025",
      excerpt: "Meet our incredible volunteer of the month! Their dedication and passion for community service exemplifies what it means to rise by lifting others. Learn about their inspiring contributions to Lenity Hearts International.",
      author: "Lenity Hearts International",
      date: "November 2025",
      slug: "volunteer-of-the-month-november-2025",
      externalLink: "https://www.linkedin.com/posts/lenityheartsinternational_lenityhearts-volunteersmakeadifference-werisebyliftingothers-activity-7400960157540683776-Fxyy"
    },
    {
      id: 1,
      title: "Empowering Communities: The Journey of Lenity Hearts International",
      excerpt: "In a world where challenges such as unequal access to quality education, healthcare, and economic opportunities persist, the need for sustainable community empowerment has never been greater.",
      author: "Ssekyewa Jessy Kavuma",
      date: "February 2, 2025",
      slug: "empowering-communities-journey"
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
              Media & Updates
            </h1>
            <p className="text-xl text-center text-muted-foreground max-w-2xl mx-auto">
              Stories, updates, and media from Lenity Hearts International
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
                    {article.externalLink ? (
                      <a 
                        href={article.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline font-medium"
                      >
                        Read on LinkedIn →
                      </a>
                    ) : (
                      <Link 
                        to={`/media/${article.slug}`}
                        className="text-primary hover:underline font-medium"
                      >
                        Read More →
                      </Link>
                    )}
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

export default MediaPage;
