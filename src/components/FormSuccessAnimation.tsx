import { Heart, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FormSuccessAnimationProps {
  onReset: () => void;
  accentColor?: "primary" | "secondary" | "accent";
}

const FormSuccessAnimation = ({ onReset, accentColor = "primary" }: FormSuccessAnimationProps) => {
  const colorClasses = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent"
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-6 animate-fade-in">
      <div className="relative">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center animate-scale-in">
          <CheckCircle className={`w-10 h-10 ${colorClasses[accentColor]}`} />
        </div>
        <Heart 
          className="absolute -top-2 -right-2 w-6 h-6 text-accent animate-fade-in" 
          style={{ animationDelay: "0.3s" }} 
        />
      </div>
      
      <div className="text-center space-y-3">
        <h3 className="text-2xl font-bold text-foreground animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Thank You!
        </h3>
        <p className="text-muted-foreground animate-fade-in" style={{ animationDelay: "0.3s" }}>
          Your email client has been opened.
        </p>
        <p 
          className="text-lg font-semibold italic bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          "We Rise by Lifting Others"
        </p>
      </div>

      <Button 
        variant="outline" 
        onClick={onReset}
        className="animate-fade-in"
        style={{ animationDelay: "0.6s" }}
      >
        Send Another Message
      </Button>
    </div>
  );
};

export default FormSuccessAnimation;