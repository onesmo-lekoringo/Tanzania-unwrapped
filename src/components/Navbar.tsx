import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
const logo = "/logo.png";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Packages" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isPackageDetail = pathname.startsWith("/packages/");
  const isBlogPostDetail = pathname.startsWith("/blog/");
  const isTransparentPage = isHome || isPackageDetail || isBlogPostDetail;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const solid = scrolled || !isTransparentPage || open;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        solid ? "bg-background/95 backdrop-blur border-b border-border" : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between h-20 md:h-24">
        <Link to="/" className="flex items-center gap-3" aria-label="Tanzania Unwrapped home">
          <img src={logo} alt="Tanzania Unwrapped logo" className="h-12 w-12 md:h-14 md:w-14 rounded-full object-cover" />
          <div className="leading-tight hidden sm:block">
            <div className={cn("font-display font-bold text-lg md:text-xl", solid ? "text-foreground" : "text-cream")}>
              Tanzania Unwrapped
            </div>
            <div className={cn("text-[10px] md:text-xs uppercase tracking-[0.2em]", solid ? "text-muted-foreground" : "text-cream/80")}>
              Where Adventure Has No Limits
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium tracking-wide transition-colors relative py-2",
                  solid ? "text-foreground hover:text-accent" : "text-cream hover:text-cream/80",
                  isActive && "after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-accent"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/plan"
            className="ml-2 inline-flex items-center px-5 py-2.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent/90 transition-colors"
          >
            Plan your trip
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className={cn("lg:hidden p-2 rounded-md", solid ? "text-foreground" : "text-cream")}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container py-6 flex flex-col gap-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn("text-lg font-display font-semibold py-2 border-b border-border", isActive && "text-accent")
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/plan" className="mt-2 inline-flex justify-center px-5 py-3 rounded-full bg-accent text-accent-foreground font-semibold">
              Plan your trip
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
