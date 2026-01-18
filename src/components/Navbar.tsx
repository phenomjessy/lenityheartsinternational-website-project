import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Lenity Hearts International
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-foreground hover:text-primary transition-colors ${
                location.pathname === "/" ? "text-primary font-semibold" : ""
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-foreground hover:text-primary transition-colors ${
                location.pathname === "/about" ? "text-primary font-semibold" : ""
              }`}
            >
              About
            </Link>
            <Link
              to="/programs"
              className={`text-foreground hover:text-primary transition-colors ${
                location.pathname === "/programs" ? "text-primary font-semibold" : ""
              }`}
            >
              Programs
            </Link>
            <Link
              to="/team"
              className={`text-foreground hover:text-primary transition-colors ${
                location.pathname === "/team" ? "text-primary font-semibold" : ""
              }`}
            >
              Team
            </Link>
            <Link
              to="/media"
              className={`text-foreground hover:text-primary transition-colors ${
                location.pathname === "/media" || location.pathname.startsWith("/media/") ? "text-primary font-semibold" : ""
              }`}
            >
              Media
            </Link>
            <ThemeToggle />
            <Button className="bg-accent hover:bg-accent/90" asChild>
              <Link to="/get-involved">Get Involved</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              About
            </Link>
            <Link
              to="/programs"
              onClick={() => setIsOpen(false)}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Programs
            </Link>
            <Link
              to="/team"
              onClick={() => setIsOpen(false)}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Team
            </Link>
            <Link
              to="/media"
              onClick={() => setIsOpen(false)}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Media
            </Link>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Button
                onClick={() => setIsOpen(false)}
                className="flex-1 bg-accent hover:bg-accent/90"
                asChild
              >
                <Link to="/get-involved">Get Involved</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
