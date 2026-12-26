import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import Container from "./Container";
import BrandLogo from "../ui/BrandLogo";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Catalog", to: "/catalog" },
  { label: "Featured", to: "/#featured" },
  { label: "Moods", to: "/#moods" },
  { label: "Reviews", to: "/#reviews" },
  { label: "Terms", to: "/terms" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "";

  const firstName = user?.name?.split(" ")[0] || "";

  function isLinkActive(to) {
    if (to === "/") return location.pathname === "/" && !location.hash;
    if (to.startsWith("/#")) {
      return location.pathname === "/" && location.hash === to.slice(1);
    }
    return location.pathname === to;
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0b0b0ff5] backdrop-blur-md">
      <Container className="flex h-[80px] items-center justify-between gap-4 sm:h-[88px]">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Chalchitra Hub home">
          <BrandLogo iconSize={26} textClass="text-[19px]" />
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
          {navLinks.map((item) => {
            const active = isLinkActive(item.to);
            const Component = item.to.startsWith("/#") ? "a" : NavLink;
            const linkProps = item.to.startsWith("/#")
              ? { href: item.to }
              : { to: item.to };

            return (
              <Component
                key={item.to}
                {...linkProps}
                className={`relative py-2 text-[13px] font-medium transition-colors ${
                  active ? "text-white" : "text-muted hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute right-0 -bottom-0.5 left-0 mx-auto h-[2px] w-[19px] rounded-full bg-accent" />
                )}
              </Component>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <a
            href="/#featured"
            aria-label="Browse featured movies"
            className="rounded-lg p-2 text-muted transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <Search size={18} />
          </a>

          {user ? (
            <div className="flex items-center gap-3">
              {user.role === "admin" && <Link to="/studio" className="text-[13px] text-muted hover:text-white">Studio</Link>}
              <Link to="/profile" className="text-[13px] text-muted hover:text-white">Profile</Link>
              <Link to="/dashboard" className="text-[13px] font-medium text-muted hover:text-white">
                Dashboard
              </Link>
              <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-surface py-1 pr-3 pl-1">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#394340] text-xs font-semibold text-[#D2DCD5]">
                  {initials || "CH"}
                </span>
                <span className="text-[13px] font-medium text-white">{firstName}</span>
              </div>
              <Button variant="secondary" onClick={logout}>
                Log out
              </Button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="px-2 py-2 text-[13px] font-medium text-white/85 transition-colors hover:text-white"
              >
                Log in
              </Link>
              <Button as={Link} to="/register">
                Get started
                <ArrowUpRight size={15} />
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/10 bg-surface text-white xl:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-white/[0.07] bg-background xl:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((item) => {
              const Component = item.to.startsWith("/#") ? "a" : Link;
              const linkProps = item.to.startsWith("/#")
                ? { href: item.to }
                : { to: item.to };

              return (
                <Component
                  key={item.to}
                  {...linkProps}
                  onClick={() => setOpen(false)}
                  className="rounded-[8px] px-3 py-2.5 text-sm font-medium text-muted hover:bg-surface hover:text-white"
                >
                  {item.label}
                </Component>
              );
            })}

            <div className="mt-3 flex flex-col gap-2 border-t border-white/[0.07] pt-3">
              {user ? (
                <>
                  {user.role === "admin" && <Link to="/studio" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-muted">Studio</Link>}
                  <Link to="/profile" onClick={() => setOpen(false)} className="px-3 py-2 text-sm text-muted">Profile</Link>
                  <Link to="/dashboard" onClick={() => setOpen(false)} className="rounded-[8px] px-3 py-2.5 text-sm font-medium text-muted hover:bg-surface hover:text-white">
                    Dashboard
                  </Link>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                  >
                    Log out ({firstName})
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="secondary"
                    onClick={() => setOpen(false)}
                  >
                    Log in
                  </Button>
                  <Button as={Link} to="/register" onClick={() => setOpen(false)}>
                    Get started
                    <ArrowUpRight size={15} />
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
