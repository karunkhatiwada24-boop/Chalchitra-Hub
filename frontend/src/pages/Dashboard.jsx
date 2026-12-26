import { createElement } from "react";
import { CalendarDays, Mail, ShieldCheck, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Container from "../components/layout/Container";
import { useAuth } from "../hooks/useAuth";

function formatCreatedAt(value) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);
}

export default function Dashboard() {
  const { user } = useAuth();

  const details = [
    { label: "Name", value: user.name, Icon: UserRound },
    { label: "Role", value: user.role || "user", Icon: ShieldCheck },
    { label: "Account created", value: formatCreatedAt(user.created_at), Icon: CalendarDays },
    { label: "Email", value: user.email, Icon: Mail },
  ];

  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-4xl">
        <p className="eyebrow">Your account</p>
        <h1 className="mt-4 font-display text-5xl font-bold tracking-wide sm:text-6xl">
          Welcome, {user.name.split(" ")[0]}.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
          Your Chalchitra Hub profile is ready. Here are the details associated with your account.
        </p>

        <div className="mt-8 flex items-center gap-4">
          {user.profile_picture && <img src={user.profile_picture} alt="Your profile" className="h-20 w-20 rounded-full border border-white/15 object-cover" />}
          <Button as={Link} to="/profile" variant="secondary">Edit profile picture</Button>
        </div>
        <Card className="mt-6 p-0">
          <dl className="divide-y divide-white/[0.07]">
            {details.map(({ label, value, Icon: DetailIcon }) => (
              <div key={label} className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <dt className="flex items-center gap-3 text-sm text-muted">
                  {createElement(DetailIcon, { size: 17, className: "text-accent", "aria-hidden": true })}
                  {label}
                </dt>
                <dd className="text-sm font-medium text-white sm:text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Button as={Link} to="/" variant="secondary" className="mt-6">
          Explore movies
        </Button>
        <Button as={Link} to="/watchlist" className="mt-6 ml-3">
          Open my watchlist
        </Button>
      </Container>
    </section>
  );
}
