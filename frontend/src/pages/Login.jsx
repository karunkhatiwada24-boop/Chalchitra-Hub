import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || "/dashboard";

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setInfoMessage("");

    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      heroTitle="Welcome back to Chalchitra Hub."
      heroSubtitle="Your next movie is waiting."
      title="Good to see you again."
      subtitle="Log in for a little more movie magic."
      footer={
        <div className="space-y-3">
          <p>
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-semibold text-accent hover:text-accent-hover">
              Create Account
            </Link>
          </p>
          <p className="text-[11px] text-subtle">
            By logging in, you agree to our{" "}
            <Link to="/terms" className="underline hover:text-white">
              Terms &amp; Conditions
            </Link>
            .
          </p>
        </div>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {location.state?.registered && (
          <Alert type="success">
            Account created successfully. You can log in now.
          </Alert>
        )}
        <Alert type="success">{infoMessage}</Alert>
        <Alert>{serverError}</Alert>

        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="At least 6 characters"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Button type="submit" className="mt-1 w-full" disabled={submitting}>
          {submitting ? "Logging in..." : "Login"}
          {!submitting && <ArrowRight size={15} />}
        </Button>

        <div>
          <button
            type="button"
            onClick={() =>
              setInfoMessage("Password reset via email will be available in a future sprint.")
            }
            className="cursor-pointer text-[13px] text-muted transition-colors hover:text-white"
          >
            Forgot password?
          </button>
        </div>
      </form>
    </AuthCard>
  );
}
