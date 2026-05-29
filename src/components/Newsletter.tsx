import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";

const emailSchema = z.string().trim().email({ message: "Please enter a valid email" }).max(255);

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      toast({ title: "Invalid email", description: result.error.issues[0].message, variant: "destructive" });
      return;
    }
    setLoading(true);
    // Open mail client to subscribe via email
    const subject = encodeURIComponent("Newsletter Subscription");
    const body = encodeURIComponent(`Please subscribe me to the Lenity Hearts International newsletter.\n\nEmail: ${result.data}`);
    window.location.href = `mailto:lenityheartsinternational@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      toast({ title: "Thank you for subscribing!", description: "We'll keep you updated on our latest news and impact stories." });
      setEmail("");
      setLoading(false);
    }, 500);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-secondary/10 to-primary/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Stay updated with our latest stories, programs, and impact. Join our community of changemakers.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
              aria-label="Email address"
            />
            <Button type="submit" disabled={loading} className="bg-accent hover:bg-accent/90">
              {loading ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
