import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Info, Loader2, Lock } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { ADMIN_KEY } from "@/lib/store";
import { checkDemoLogin, DEMO_ADMIN } from "@/lib/validate";
import { SafeImage } from "@/components/site/SafeImage";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login | SOLBHA ENERGY LLP" }, { name: "robots", content: "noindex" }] }),
  component: AdminLogin,
});

function AdminLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setErr("");
    if (!email || !password) { setErr("Please enter email and password."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (!checkDemoLogin(email, password)) { setErr("Invalid demo credentials."); return; }
      sessionStorage.setItem(ADMIN_KEY, "1");
      void nav({ to: "/admin/dashboard", search: { tab: "overview" } });
    }, 700);
  };
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden bg-primary lg:block">
        <SafeImage src={IMAGES.servicesHero} alt="Construction cranes" loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="relative p-12"><Logo light /></div>
        <p className="absolute bottom-12 left-12 max-w-sm font-display text-3xl font-extrabold text-primary-foreground">Manage your website content in one place.</p>
      </div>
      <div className="flex items-center justify-center bg-secondary p-6">
        <form onSubmit={submit} className="w-full max-w-md rounded-sm bg-background p-8 shadow-elegant">
          <div className="lg:hidden"><Logo /></div>
          <Lock className="mt-6 h-8 w-8 text-accent" />
          <h1 className="mt-4 text-2xl font-extrabold text-primary">Admin Login</h1>
          <div className="mt-5 flex gap-2 rounded-sm border border-accent/40 bg-accent/10 p-3 text-xs text-charcoal">
            <Info className="h-4 w-4 shrink-0 text-accent" />
            <div><strong>Demo credentials</strong><br />Email: {DEMO_ADMIN.email}<br />Password: {DEMO_ADMIN.password}<br /><span className="text-muted-foreground">Frontend-only demo login – not production security.</span>
              <button type="button" onClick={() => { setEmail(DEMO_ADMIN.email); setPassword(DEMO_ADMIN.password); setErr(""); }} className="mt-2 block rounded-sm bg-accent px-3 py-1.5 text-xs font-bold text-accent-foreground hover:brightness-110">Auto-fill Demo Credentials</button></div>
          </div>
          <label className="mt-6 block text-sm font-semibold text-charcoal">Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full rounded-sm border border-input px-3 py-3" />
          </label>
          <label className="mt-4 block text-sm font-semibold text-charcoal">Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5 w-full rounded-sm border border-input px-3 py-3" />
          </label>
          {err && <p role="alert" className="mt-3 text-sm text-destructive">{err}</p>}
          <button type="submit" disabled={loading} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary py-3.5 font-bold text-primary-foreground disabled:opacity-70">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />} Sign In
          </button>
          <Link to="/" className="mt-5 block text-center text-sm text-muted-foreground hover:text-accent">← Back to website</Link>
        </form>
      </div>
    </div>
  );
}
