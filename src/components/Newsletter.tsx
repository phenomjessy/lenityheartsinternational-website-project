import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";

const subscribeSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100),
  lastName: z.string().trim().min(1, "Last name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
});

const Newsletter = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = subscribeSchema.safeParse({ firstName, lastName, email });
    if (!result.success) {
      toast({
        title: "Invalid details",
        description: result.error.issues[0].message,
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    const { firstName: fn, lastName: ln, email: em } = result.data;
    const subject = encodeURIComponent("Newsletter Subscription");
    const body = encodeURIComponent(
      `Hello Lenity Hearts International team,\n\nPlease subscribe me to your newsletter.\n\nFirst Name: ${fn}\nLast Name: ${ln}\nEmail: ${em}\n\nThank you!`
    );
    // Opens the user's email client with a pre-filled message addressed to us,
    // so we automatically receive the subscription email when they hit send.
    window.location.href = `mailto:lenityheartsinternational@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      toast({
        title: `Thank you, ${fn}!`,
        description: "Your email client has opened — just hit send to complete your subscription.",
      });
      setFirstName("");
      setLastName("");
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
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <Input
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                aria-label="First name"
              />
              <Input
                type="text"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                aria-label="Last name"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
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
            </div>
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
