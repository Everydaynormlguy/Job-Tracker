import { motion } from "framer-motion";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Input, Label } from "../components/ui/Field.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export const AuthPage = ({ mode }) => {
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isSignup) {
        await signup(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center p-4">
      <motion.div
        className="grid w-full max-w-5xl gap-6 lg:grid-cols-[1.1fr_0.9fr]"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <section className="flex min-h-[520px] flex-col justify-end overflow-hidden rounded-lg border border-white/12 bg-black/30 p-8 shadow-glow">
          <p className="text-sm font-semibold uppercase text-teal-200">Trackwise</p>
          <h1 className="mt-3 max-w-lg text-4xl font-bold md:text-5xl">Turn job search chaos into a clean pipeline.</h1>
          <p className="mt-4 max-w-lg text-white/68">
            Capture applications, follow-ups, resumes, and outcomes in one place that feels calm enough to use every day.
          </p>
        </section>

        <Card>
          <h2 className="text-2xl font-bold">{isSignup ? "Create your workspace" : "Welcome back"}</h2>
          <p className="mt-2 text-sm text-white/58">
            {isSignup ? "Start tracking every application from day one." : "Pick up your search where you left it."}
          </p>

          <form className="mt-6 grid gap-4" onSubmit={submit}>
            {isSignup ? (
              <div>
                <Label>Name</Label>
                <Input value={form.name} onChange={update("name")} placeholder="Your name" required />
              </div>
            ) : null}

            <div>
              <Label>Email</Label>
              <Input type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" required />
            </div>

            <div>
              <Label>Password</Label>
              <Input
                type="password"
                value={form.password}
                onChange={update("password")}
                placeholder="Minimum 8 characters"
                minLength={8}
                required
              />
            </div>

            {error ? <p className="rounded-md border border-rose-200/20 bg-rose-300/10 p-3 text-sm text-rose-100">{error}</p> : null}

            <Button disabled={loading}>{loading ? "Working..." : isSignup ? "Sign up" : "Log in"}</Button>
          </form>

          <p className="mt-5 text-sm text-white/58">
            {isSignup ? "Already have an account?" : "New here?"}{" "}
            <Link className="font-semibold text-teal-200" to={isSignup ? "/login" : "/signup"}>
              {isSignup ? "Log in" : "Create an account"}
            </Link>
          </p>
        </Card>
      </motion.div>
    </main>
  );
};
