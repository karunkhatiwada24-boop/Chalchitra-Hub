import { Link } from "react-router-dom";
import Container from "./Container";
import BrandLogo from "../ui/BrandLogo";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-background py-8 text-[13px] text-subtle">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/" aria-label="Chalchitra Hub">
            <BrandLogo iconSize={20} textClass="text-[15px]" />
          </Link>
          <span className="text-subtle">Good movies. Every mood.</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link to="/terms" className="transition-colors hover:text-white">
            Terms &amp; Conditions
          </Link>
          <Link to="/login" className="transition-colors hover:text-white">
            Log in
          </Link>
          <Link to="/register" className="transition-colors hover:text-white">
            Register
          </Link>
          <span>&copy; {year} Chalchitra Hub</span>
        </div>
      </Container>
    </footer>
  );
}
