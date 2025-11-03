import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Home, Building2, Newspaper, Users, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-primary-foreground/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-accent" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary-foreground uppercase tracking-wide">Dwell</span>
              <span className="text-xs text-primary-foreground/80 uppercase tracking-wider">Properties</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
            >
              Home
            </Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-primary-foreground hover:text-accent transition-colors font-medium focus:outline-none">
                Properties
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-popover border-border">
                <DropdownMenuItem asChild>
                  <Link to="/properties" className="cursor-pointer">All</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/buy" className="cursor-pointer">Buy</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/rent" className="cursor-pointer">Rent</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/news"
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
            >
              News
            </Link>

            <Link
              to="/#team"
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
            >
              Team
            </Link>

            <Link
              to="/#contact"
              className="text-primary-foreground hover:text-accent transition-colors font-medium"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-primary-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-primary-foreground/10">
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Home className="h-5 w-5" />
              Home
            </Link>
            <Link
              to="/properties"
              className="flex items-center gap-3 px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Building2 className="h-5 w-5" />
              All Properties
            </Link>
            <Link
              to="/buy"
              className="flex items-center gap-3 px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Building2 className="h-5 w-5" />
              Buy
            </Link>
            <Link
              to="/rent"
              className="flex items-center gap-3 px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Building2 className="h-5 w-5" />
              Rent
            </Link>
            <Link
              to="/news"
              className="flex items-center gap-3 px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Newspaper className="h-5 w-5" />
              News
            </Link>
            <Link
              to="/#team"
              className="flex items-center gap-3 px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Users className="h-5 w-5" />
              Team
            </Link>
            <Link
              to="/#contact"
              className="flex items-center gap-3 px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Phone className="h-5 w-5" />
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
