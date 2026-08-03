import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Calendar, User, Play, ExternalLink, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";

// Import gallery images
import heiTreePlanting from "@/assets/hei-tree-planting.jpg";
import treePlantingChildren from "@/assets/tree-planting-children.jpg";
import mhasiGirls from "@/assets/mhasi-girls.jpg";
import jessyTreePlanting from "@/assets/jessy-tree-planting.jpg";
import jessyAmericanCenter from "@/assets/jessy-american-center.jpg";
import jessyKigali from "@/assets/jessy-kigali-business-show.jpg";

const MediaPage = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const articles = [
    {
      id: 3,
      title: "MHASI 2026 Official Launch",
      excerpt:
        "Lenity Hearts International officially launched the Menstrual Health Awareness and Support Initiative (MHASI) 2026 through a virtual meeting held on 1 May 2026, welcoming new members, volunteers and ambassadors.",
      author: "Lenity Hearts International",
      date: "1 May 2026",
      slug: "mhasi-updates/mhasi-2026-official-launch",
    },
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

  const galleryImages = [
    { src: heiTreePlanting, alt: "Hearts for the Earth Initiative - Tree Planting", caption: "HEI Tree Planting Campaign" },
    { src: treePlantingChildren, alt: "Children participating in tree planting", caption: "Youth Environmental Education" },
    { src: jessyTreePlanting, alt: "Executive Director planting trees in the community", caption: "ED Community Tree Planting - HEI" },
    { src: mhasiGirls, alt: "MHASI program beneficiaries", caption: "MHASI Program" },
    { src: jessyAmericanCenter, alt: "Executive Director at youth event at American Center Kampala", caption: "Youth Event at American Center Kampala" },
    { src: jessyKigali, alt: "Executive Director at Kigali Business Show, Kigali Convention Center, Rwanda", caption: "Kigali Business Show - Rwanda" },
  ];

  const youtubeVideos = [
    {
      id: "1",
      title: "Lenity Hearts International - Our Mission",
      videoId: "YOUR_VIDEO_ID_1", // Replace with actual video IDs
      thumbnail: "https://img.youtube.com/vi/YOUR_VIDEO_ID_1/maxresdefault.jpg"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEO title="Media & Stories - Lenity Hearts International" description="Articles, photo gallery, and news coverage of Lenity Hearts International's work empowering communities in Uganda." path="/media" />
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

        {/* Photo Gallery Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-4">
                <Image className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium text-primary uppercase tracking-wider">Gallery</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Photo Gallery</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Capturing moments of impact from our programs and community activities
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galleryImages.map((image, index) => (
                <Dialog key={index}>
                  <DialogTrigger asChild>
                    <div 
                      className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square"
                      onClick={() => setSelectedImage(image.src)}
                    >
                      <img 
                        src={image.src} 
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end">
                        <p className="text-white p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium">
                          {image.caption}
                        </p>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl p-0 overflow-hidden">
                    <img 
                      src={image.src} 
                      alt={image.alt}
                      className="w-full h-auto"
                    />
                    <p className="p-4 text-center font-medium">{image.caption}</p>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        </section>

        {/* YouTube Videos Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-4">
                <Play className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium text-primary uppercase tracking-wider">Videos</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Watch Our Story</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                Follow our journey and see the impact of our programs through video
              </p>
              <Button asChild variant="outline" className="gap-2">
                <a 
                  href="https://www.youtube.com/@lenityhearts" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  Visit Our YouTube Channel
                </a>
              </Button>
            </div>

            {/* YouTube Channel Embed */}
            <div className="max-w-4xl mx-auto">
              <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src="https://www.youtube.com/embed?listType=user_uploads&list=lenityhearts"
                  title="Lenity Hearts International YouTube Channel"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="text-center text-muted-foreground mt-4">
                Subscribe to our channel for the latest updates and stories from our community
              </p>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Articles & Updates</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Read the latest news and stories from our organization
              </p>
            </div>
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
                        to={article.slug.startsWith("mhasi-updates/") ? `/${article.slug}` : `/media/${article.slug}`}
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
