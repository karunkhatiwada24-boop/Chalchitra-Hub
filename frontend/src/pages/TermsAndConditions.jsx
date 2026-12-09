import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const TERMS_SECTIONS = [
  {
    number: "01",
    title: "Acceptance of Terms",
    body: "By creating an account or accessing Chalchitra Hub, you agree to comply with these Terms & Conditions and all applicable laws. If you do not agree with any part of these terms, please refrain from using the platform.",
  },
  {
    number: "02",
    title: "Account Registration & Security",
    body: "You must provide accurate information when registering and keep your login credentials confidential. You are responsible for all activity occurring under your account and should notify us immediately if you suspect unauthorized access.",
  },
  {
    number: "03",
    title: "Mood Discovery, Watchlists & Reviews",
    body: "Chalchitra Hub allows members to explore films by mood, maintain personal watchlists, and share authentic audience reviews. By posting reviews, you confirm that your feedback reflects your genuine opinion and does not contain spoilers without notice, hate speech, or spam.",
  },
  {
    number: "04",
    title: "Acceptable Use",
    body: "You agree not to misuse the platform, attempt to bypass authentication middleware, scrape content excessively, or upload malicious payloads. We reserve the right to suspend accounts that violate community standards or disrupt service reliability.",
  },
  {
    number: "05",
    title: "Intellectual Property & Movie Metadata",
    body: "All Chalchitra Hub branding, visual design systems, and platform code belong to Chalchitra Hub. Film titles, posters, trailers, and metadata remain the property of their respective studios and rights holders and are displayed solely for discovery and review.",
  },
  {
    number: "06",
    title: "Sessions, Cookies & Privacy",
    body: "Authentication uses secure httpOnly cookies to protect your active session. We only store the account details required to operate your profile, watchlist, and review history and never sell your personal information to third parties.",
  },
  {
    number: "07",
    title: "Changes to These Terms",
    body: "As Chalchitra Hub evolves across upcoming releases, we may update these Terms & Conditions. Continued use of the platform after updates are published constitutes acceptance of the revised terms.",
  },
];

export default function TermsAndConditions() {
  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-white"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>
        </div>

        <div className="border-b border-white/[0.07] pb-8">
          <p className="eyebrow">Legal &amp; Community Guidelines</p>
          <h1 className="mt-4 text-[34px] font-bold tracking-[-1px] text-white sm:text-[40px]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
            Clear rules for exploring mood-based film recommendations, saving watchlists, and sharing honest reviews on Chalchitra Hub.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-3.5 py-1.5 text-xs text-muted">
            <ShieldCheck size={14} className="text-accent" />
            Effective Date: December 2026 &middot; Chalchitra Hub
          </div>
        </div>

        <div className="mt-8 grid gap-4">
          {TERMS_SECTIONS.map((section) => (
            <Card key={section.number} className="transition-colors hover:border-white/15">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
                <span className="text-xs font-bold tracking-[2px] text-accent">
                  {section.number}
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {section.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {section.body}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[12px] border border-white/[0.07] bg-surface p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-white">
              Ready to start discovering films by mood?
            </h2>
            <p className="mt-1 text-sm text-muted">
              Create your Chalchitra Hub account or sign back in anytime.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button as={Link} to="/login" variant="secondary">
              Log in
            </Button>
            <Button as={Link} to="/register">
              Create Account
              <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
