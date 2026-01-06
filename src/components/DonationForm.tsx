import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FormSuccessAnimation from "@/components/FormSuccessAnimation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const DonationForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    donationType: "",
    amount: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      donationType: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { name, email, donationType, amount, message } = formData;
    const subject = `Donation Inquiry - ${donationType}`;
    const body = `Hello Lenity Hearts International,

My name is ${name} and I am interested in making a donation.

Email: ${email}
Donation Type: ${donationType}
Amount Interested: ${amount || "To be discussed"}

Additional Message:
${message || "N/A"}

Please provide me with the necessary information to proceed with my donation.

Thank you!
${name}`;
    
    const mailtoLink = `mailto:lenityheartsinternational@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_blank');
    
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", donationType: "", amount: "", message: "" });
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return <FormSuccessAnimation onReset={handleReset} accentColor="accent" />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2">
          Your Name
        </label>
        <Input
          id="name"
          placeholder="John Doe"
          required
          className="w-full"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email Address
        </label>
        <Input
          id="email"
          type="email"
          placeholder="john@example.com"
          required
          className="w-full"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="donationType" className="block text-sm font-medium mb-2">
          Donation Type
        </label>
        <Select value={formData.donationType} onValueChange={handleSelectChange} required>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select donation type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="One-Time Donation">One-Time Donation</SelectItem>
            <SelectItem value="Monthly Giving">Monthly Giving</SelectItem>
            <SelectItem value="Corporate Sponsorship">Corporate Sponsorship</SelectItem>
            <SelectItem value="Grant/Foundation">Grant/Foundation</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label htmlFor="amount" className="block text-sm font-medium mb-2">
          Amount (Optional)
        </label>
        <Input
          id="amount"
          placeholder="e.g., $100"
          className="w-full"
          value={formData.amount}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          Additional Message (Optional)
        </label>
        <Textarea
          id="message"
          placeholder="Tell us more about your interest in supporting our work..."
          rows={3}
          className="w-full resize-none"
          value={formData.message}
          onChange={handleChange}
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-accent hover:bg-accent/90"
        size="lg"
      >
        <Heart className="mr-2 w-5 h-5" />
        Submit Donation Inquiry
      </Button>
    </form>
  );
};

export default DonationForm;