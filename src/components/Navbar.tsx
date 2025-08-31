
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { 
      name: "Services", 
      path: "/services",
      submenu: [
        { name: "Digital Transformation", path: "/services#digital" },
        { name: "Web Development", path: "/services#web" },
        { name: "Mobile App Development", path: "/services#mobile" },
        { name: "Cloud Solutions", path: "/services#cloud" },
      ]
    },
    { name: "Team", path: "/team" },
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled 
          ? "bg-white/95 backdrop-blur-md shadow-md py-2" 
          : "bg-transparent py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold text-codex-navy font-poppins">Codex</span>
              <span className="text-2xl font-bold text-codex-teal font-poppins">Tech</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navLinks.map((link) => {
                if (link.submenu) {
                  return (
                    <NavigationMenu key={link.name}>
                      <NavigationMenuList>
                        <NavigationMenuItem>
                          <NavigationMenuTrigger className={cn(
                            "py-2 font-medium transition-colors text-base",
                            location.pathname === link.path
                              ? "text-codex-teal"
                              : "text-codex-navy hover:text-codex-teal"
                          )}>{link.name}</NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <ul className="grid w-[200px] gap-2 p-2">
                              {link.submenu.map((subItem) => (
                                <li key={subItem.name}>
                                  <Link 
                                    to={subItem.path}
                                    className="block p-2 text-codex-navy hover:text-codex-teal hover:bg-gray-50 rounded-md"
                                  >
                                    {subItem.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </NavigationMenuContent>
                        </NavigationMenuItem>
                      </NavigationMenuList>
                    </NavigationMenu>
                  );
                }
                
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      "font-medium transition-colors text-base",
                      location.pathname === link.path
                        ? "text-codex-teal"
                        : "text-codex-navy hover:text-codex-teal"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Button className="btn-primary text-base">Get a Consultation</Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-codex-navy hover:text-codex-teal focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden transition-all duration-300 overflow-hidden",
          isOpen ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="px-4 pt-2 pb-5 space-y-3 bg-white/95 backdrop-blur-sm shadow-md">
          {navLinks.map((link) => {
            if (link.submenu) {
              return (
                <div key={link.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Link
                      to={link.path}
                      className={cn(
                        "font-medium block py-2",
                        location.pathname === link.path
                          ? "text-codex-teal"
                          : "text-codex-navy hover:text-codex-teal"
                      )}
                    >
                      {link.name}
                    </Link>
                    <ChevronDown size={16} className="text-codex-navy" />
                  </div>
                  <div className="pl-4 space-y-2 border-l-2 border-gray-100">
                    {link.submenu.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.path}
                        className="block py-1 text-sm text-codex-navy hover:text-codex-teal"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
            
            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "block py-2 font-medium",
                  location.pathname === link.path
                    ? "text-codex-teal"
                    : "text-codex-navy hover:text-codex-teal"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <Button className="btn-primary w-full">Get a Consultation</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
