import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import ImagePicker from "../components/ui/ImagePicker";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { validateRegister } from "../utils/validators";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
    profilePicture: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        termsAccepted: form.termsAccepted,
        profilePicture: form.profilePicture,
      });
      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      heroTitle="Your story starts here."
      heroSubtitle="Your next movie is waiting."
      title="Create your account"
      subtitle="Discover movies. Find your people. Feel something."
      footer={
        <p>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-accent hover:text-accent-hover">
            Login
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert>{serverError}</Alert>

        <Input
          id="name"
          name="name"
          label="Full Name"
          placeholder="Alex Sharma"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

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
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Enter your password again"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <ImagePicker label="Profile picture" required value={form.profilePicture} onChange={(profilePicture) => setForm((prev) => ({ ...prev, profilePicture }))} />
        {errors.profilePicture && <p className="text-xs text-error">{errors.profilePicture}</p>}

        <div className="flex flex-col gap-1.5 pt-1">
          <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-muted">
            <input
              type="checkbox"
              name="termsAccepted"
              checked={form.termsAccepted}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-input accent-accent"
            />
            <span>
              I agree to the{" "}
              <Link
                to="/terms"
                className="font-medium text-white underline decoration-white/30 underline-offset-2 hover:text-accent"
              >
                Terms &amp; Conditions
              </Link>{" "}
              of Chalchitra Hub.
            </span>
          </label>
          {errors.termsAccepted && (
            <p className="text-xs text-error">{errors.termsAccepted}</p>
          )}
        </div>

        <Button type="submit" className="mt-1 w-full" disabled={submitting}>
          {submitting ? "Creating Account..." : "Create Account"}
          {!submitting && <ArrowRight size={15} />}
        </Button>
      </form>
    </AuthCard>
  );
}
