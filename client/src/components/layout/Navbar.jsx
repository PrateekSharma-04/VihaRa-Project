import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, User, Menu, X } from "lucide-react";
import logo from "../../assets/Images/vihara-main-logo.webp";
import DestinationsMenu from "./DestinationsMenu";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  // Menus remember the path they were opened on, so they close when the route changes
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const [destinationsPath, setDestinationsPath] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  const menuOpen = mobileMenuPath === pathname;
  const destinationsOpen = destinationsPath === pathname;

  // Pages whose top area is light, so the navbar needs dark text
  const isLightPage = pathname.startsWith("/aiva");
  const solid = scrolled || menuOpen || destinationsOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const setDestinationsOpen = useCallback(
    (isOpen) => setDestinationsPath(isOpen ? pathname : null),
    [pathname]
  );

  const closeMobileMenu = useCallback(() => setMobileMenuPath(null), []);

  const textColor = solid || isLightPage ? "text-brand" : "text-white";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        solid ? "bg-cream/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="w-full px-6 md:px-10 lg:px-16 xl:px-24 2xl:px-32">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" aria-label="VihaRa home">
            <img
              src={logo}
              alt="Vihara Logo"
              width={400}
              height={217}
              className="h-10 md:h-15 w-auto"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div
            className={`hidden md:flex h-full items-center gap-10 text-lg font-medium transition-colors duration-300 ${textColor}`}
          >
            <DestinationsMenu
              open={destinationsOpen}
              onOpenChange={setDestinationsOpen}
              textColor={textColor}
            />
            <Link to="/aiva">Explore with AiVa</Link>
            <Link to="/stories">Stories</Link>
          </div>

          {/* Icons + Hamburger */}
          <div
            className={`flex items-center gap-6 transition-colors duration-300 ${textColor}`}
          >
            <button
              type="button"
              aria-label="Search places"
              onClick={() => navigate("/explore", { state: { focusSearch: true } })}
              className="hover:scale-110 transition"
            >
              <Search size={22} />
            </button>

            <button
              type="button"
              aria-label="Sign in coming soon"
              title="Sign in coming soon"
              disabled
              className="opacity-70"
            >
              <User size={22} />
            </button>

            {/* Hamburger (Mobile) */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuPath(menuOpen ? null : pathname)}
              className="md:hidden"
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && <MobileMenu onClose={closeMobileMenu} />}
    </nav>
  );
};

export default Navbar;
