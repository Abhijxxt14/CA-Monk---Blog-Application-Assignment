import { TrendingUp, BookOpen, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  return (
    <header className="gradient-hero shadow-nav sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-8">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo.jpg" 
              alt="CA MONK Logo" 
              className="w-9 h-9 rounded-lg object-contain"
            />
            <span className="text-lg font-semibold text-primary-foreground tracking-tight">
              CA MONK
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              Home
            </Link>
            <a href="#" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              Articles
            </a>
            <a href="#" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              Courses
            </a>
            <a href="#" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              Resources
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-accent/10">
              Sign In
            </Button>
            <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium">
              <Link to="/blogs">
                <BookOpen className="w-4 h-4 mr-2" />
                View Blogs
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary-foreground hover:bg-accent/10"
            onClick={onMenuClick}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
