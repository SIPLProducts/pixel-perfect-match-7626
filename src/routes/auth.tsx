import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { requestPasswordRecovery, signInWithUsername } from "@/lib/sign-in.functions";
import { parseSignInIdentifier } from "@/lib/sign-in-identifier";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Eye, EyeOff, Fingerprint, LoaderCircle, LockKeyhole, Mail, Moon, Sun, ShieldCheck, X } from "lucide-react";
import { loginStepAction, type LoginStep } from "@/lib/login-step";
import { loginRequest } from "@/lib/login-request";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import brochure from "@/assets/hbl-corporate-brochure.jpg.asset.json";
import wordmark from "@/assets/hbl-wordmark.png.asset.json";

const brochureUrl = `https://pixel-perfect-match-7626.lovable.app${brochure.url}`;

const wordmarkUrl = `https://pixel-perfect-match-7626.lovable.app${wordmark.url}`;

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Sign in | HBL" },
    { name: "description", content: "Sign in to your Asset web portal." },
    { property: "og:title", content: "Sign in to HBL" },
    { property: "og:description", content: "Secure enterprise asset lifecycle management." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"sign-in" | "sign-up" | "forgot">("sign-in");
  const [darkAppearance, setDarkAppearance] = useState(false);
  const [step, setStep] = useState<LoginStep>("identifier");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [notice, setNotice] = useState("");
  const usernameSignIn = useServerFn(signInWithUsername);
  const recovery = useServerFn(requestPasswordRecovery);

  function changeMode(next: typeof mode) {
    setMode(next); setStep("identifier"); setErrorMessage(""); setNotice(""); setPassword(""); setShowPassword(false); setCapsLock(false);
  }

  async function submit(event: FormEvent) {
    event.preventDefault(); setErrorMessage(""); setNotice("");
    if (mode === "sign-in") {
      const action = loginStepAction(step);
      if (action === "open-workspace") { await navigate({ to: "/dashboard" }); return; }
      if (action === "continue") {
        if (!parseSignInIdentifier(email)) { setErrorMessage("Enter a valid email or username."); return; }
        setStep("password"); return;
      }
    }
    setLoading(true);
    try {
      if (mode === "forgot") {
        await loginRequest(recovery({ data: { identifier: email.trim() } }));
        setNotice("If an account exists for this SAP code or email, you’ll receive a password reset link shortly."); return;
      }
      if (mode === "sign-up") {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin, data: { full_name: fullName.trim() } } });
        if (error) throw error;
        if (!data.session) { setNotice("Check your email to confirm your account before signing in."); return; }
      } else {
        const id = parseSignInIdentifier(email);
        if (id?.kind === "username") {
          const r = await loginRequest(usernameSignIn({ data: { username: id.username, password } }));
          if (!r.ok) throw new Error("Invalid login credentials");
          const { error } = await loginRequest(supabase.auth.setSession({ access_token: r.access_token, refresh_token: r.refresh_token }));
          if (error) throw error;
        } else {
          const { error } = await loginRequest(supabase.auth.signInWithPassword({ email: email.trim(), password }));
          if (error) throw error;
        }
      }
      if (mode === "sign-in") setStep("success");
      else await navigate({ to: "/dashboard" });
    } catch (error) { setErrorMessage(error instanceof Error ? error.message : "Sign in failed. Please try again."); }
    finally { setLoading(false); }
  }

  async function signInGoogle() {
    setLoading(true); setErrorMessage("");
    try {
      const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin, extraParams: { prompt: "select_account" } });
      if (result.error) throw result.error;
      if (!result.redirected) await navigate({ to: "/dashboard" });
    } catch (error) { setErrorMessage(error instanceof Error ? error.message : "Google sign-in failed. Please try again."); }
    finally { setLoading(false); }
  }

  return <main className="hbl-login grid min-h-svh bg-auth-surface text-foreground" data-appearance={darkAppearance ? "dark" : "light"}>
    <div className="flex min-w-0 flex-col px-5 py-6 sm:px-8 lg:px-8 lg:py-7" data-testid="login-left">
      <header className="flex items-center justify-between gap-4"><div className="flex min-w-0 items-center gap-3">
        <div><img src={wordmarkUrl} alt="HBL" width={1456} height={415} className="hbl-wordmark" /></div></div>
        <Button type="button" variant="ghost" className="hbl-theme shrink-0 rounded-full" onClick={() => setDarkAppearance(!darkAppearance)} aria-label={darkAppearance ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={darkAppearance}><span className="hbl-theme-knob">{darkAppearance ? <Moon className="size-4"/> : <Sun className="size-4"/>}</span></Button>
      </header>
      <section className="soft-enter mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-8 lg:py-10" aria-labelledby="auth-title">
        <div className="hbl-auth-card rounded-[3.5rem] px-6 py-8 sm:px-8">
        <div className="hbl-segment mb-8 grid grid-cols-2 rounded-full p-1.5" role="group" aria-label="Account access">
          <Button type="button" variant="ghost" className="hbl-segment-button rounded-full text-xs" aria-pressed={mode !== "forgot"} disabled={loading} onClick={() => changeMode("sign-in")}>Sign in</Button>
          <Button type="button" variant="ghost" className="hbl-segment-button rounded-full text-xs" aria-pressed={mode === "forgot"} disabled={loading} onClick={() => changeMode("forgot")}>Forgot password</Button>
        </div>
        <div className="hbl-orbit mx-auto mb-6" data-step={mode === "sign-in" ? step : "identifier"} data-testid="login-ring" data-result={mode !== "sign-in" ? "neutral" : loading ? "pending" : errorMessage ? "failure" : step === "success" ? "success" : "neutral"} role="img" aria-label={mode !== "sign-in" ? "Account access" : loading ? "Sign-in pending" : errorMessage ? "Sign-in failed" : step === "success" ? "Sign-in successful" : "Sign-in progress"}>
          <svg className="hbl-orbit-progress" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="64"/></svg>
          <div className="hbl-security flex items-center justify-center rounded-full">{step === "success" && mode === "sign-in" ? <Check className="size-10" strokeWidth={1.6}/> : errorMessage && mode === "sign-in" ? <X className="size-10" strokeWidth={1.6}/> : <Fingerprint className="size-10" strokeWidth={1.4}/>}</div>
        </div>
        <h1 id="auth-title" className="text-center font-display text-[28px] font-bold tracking-tight">{mode === "sign-in" ? step === "success" ? "You’re in" : "Welcome back" : mode === "sign-up" ? "Create your account." : "Forgot your password?"}</h1>
        <p className="mt-2 text-center text-sm leading-6 text-muted-foreground">{mode === "sign-in" ? step === "success" ? "Click to Sign in securely" : "Sign in to your Asset web portal" : mode === "sign-up" ? "Start with your name and work email." : "Enter your SAP code (username) or account email to receive a recovery link."}</p>
        {notice && <div role="status" className="mt-6 flex items-start gap-3 rounded-lg border border-success/25 bg-success/5 p-4 text-sm leading-6"><CheckCircle2 className="mt-1 size-4 shrink-0 text-success"/>{notice}</div>}
        {errorMessage && <div role="alert" className="mt-6 rounded-lg border border-destructive/25 bg-destructive/5 p-3 text-sm text-destructive">{errorMessage}</div>}
        <form onSubmit={submit} className="mt-6 space-y-5" aria-busy={loading}>
          <fieldset disabled={loading} className="space-y-5">
            {mode === "sign-up" && <div><Label htmlFor="name">Full name</Label><Input id="name" className="mt-2 h-12 hbl-recessed rounded-full border-auth-border bg-auth-surface" placeholder="Your full name" value={fullName} onChange={e => setFullName(e.target.value)} minLength={2} maxLength={100} required autoComplete="name" /></div>}
            {(mode !== "sign-in" || step === "identifier") && <div className="soft-enter"><Label htmlFor="email">{mode === "sign-in" ? "Email or username" : mode === "forgot" ? "SAP code (username) or email" : "Email address"}</Label><div className="relative mt-2"><Mail className="absolute left-3.5 top-4 size-4 text-muted-foreground"/><Input id="email" className="h-12 hbl-recessed rounded-full border-auth-border bg-auth-surface pl-10" placeholder={mode === "sign-in" ? "you@company.com or username" : mode === "forgot" ? "0056, username or you@company.com" : "you@company.com"} type={mode === "sign-up" ? "email" : "text"} value={email} onChange={e => { setEmail(e.target.value); setErrorMessage(""); }} maxLength={255} required autoComplete={mode === "sign-up" ? "email" : "username"} spellCheck={false} autoCapitalize="none" /></div></div>}
            {mode !== "forgot" && (mode !== "sign-in" || step === "password") && <div className="soft-enter"><div className="flex items-center justify-between gap-2"><Label htmlFor="password">Password</Label></div><div className="relative mt-2"><LockKeyhole className="absolute left-3.5 top-4 size-4 text-muted-foreground"/><Input id="password" className="h-12 hbl-recessed rounded-full border-auth-border bg-auth-surface pl-10 pr-12" placeholder={mode === "sign-up" ? "At least 8 characters" : "Enter your password"} type={showPassword ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); setErrorMessage(""); }} onKeyUp={e => setCapsLock(e.getModifierState("CapsLock"))} onKeyDown={e => setCapsLock(e.getModifierState("CapsLock"))} minLength={8} maxLength={72} required autoComplete={mode === "sign-up" ? "new-password" : "current-password"}/><Button type="button" size="icon" variant="ghost" className="absolute right-1.5 top-1.5 text-muted-foreground" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} title={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff/> : <Eye/>}</Button></div>{capsLock && <p className="mt-2 text-xs text-warning" role="status">Caps Lock is on.</p>}</div>}
            {mode === "sign-in" && <div className="hbl-dots flex items-center justify-center gap-2" aria-label={`Sign-in step ${step === "identifier" ? 1 : step === "password" ? 2 : 3} of 3`}>{(["identifier", "password", "success"] as const).map(value => <span key={value} data-active={step === value}/>)}</div>}
            <div className="flex justify-center pt-2"><Button size="icon" className="hbl-arrow relative rounded-full" data-login={mode === "sign-in"} aria-label={mode === "sign-in" ? step === "identifier" ? "Continue to password" : step === "password" ? "Sign in" : "Open workspace" : mode === "forgot" ? "Send recovery link" : "Create account"} title={mode === "sign-in" ? step === "identifier" ? "Continue to password" : step === "password" ? "Sign in" : "Open workspace" : "Send recovery link"} disabled={loading}>
              {loading ? <LoaderCircle className="size-6 animate-spin" aria-label="Signing in"/> : <>{mode === "sign-in" && <span className="hbl-arrow-label" aria-hidden="true">{step === "success" ? "Sign in" : "Login"}</span>}<ArrowRight className="size-6"/></>}
            </Button></div>
            {mode === "sign-in" && step === "password" && <div className="text-center"><Button type="button" variant="link" className="h-auto p-0 text-xs text-muted-foreground" onClick={() => { setStep("identifier"); setErrorMessage(""); setPassword(""); }}><ArrowLeft className="size-3"/>Change email or username</Button></div>}
          </fieldset>
        </form>
        {mode !== "forgot" && step !== "success" && <><div className="my-6 flex items-center gap-4 text-xs text-muted-foreground"><span className="h-px flex-1 bg-auth-border"/>or continue with<span className="h-px flex-1 bg-auth-border"/></div><Button variant="outline" size="lg" className="hbl-google h-12 w-full gap-2.5 rounded-full px-3" onClick={signInGoogle} disabled={loading}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Google</Button></>}
        {mode === "forgot" ? <div className="mt-7 flex justify-center"><Button variant="link" className="h-auto gap-2 px-1 py-1 font-semibold" disabled={loading} onClick={() => changeMode("sign-in")}><ArrowLeft/>Back to sign in</Button></div> : null}
        </div>
      </section>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-auth-border pt-5 text-[11px] text-muted-foreground"><span>© 2026 HBL</span><span className="flex items-center gap-1.5"><ShieldCheck className="size-3.5"/>Secure workspace access</span></footer>
    </div>
    <aside className="hbl-brochure min-w-0 p-5 sm:p-8 lg:p-8" aria-label="HBL corporate brochure" data-testid="login-right">
      <div className="hbl-brochure-frame relative overflow-hidden rounded-3xl" data-testid="brochure-frame">
        <img src={brochureUrl} alt="HBL corporate brochure featuring aviation, data centres, telecommunications, energy, rail and defence applications" width={1389} height={768} fetchPriority="high" className="absolute inset-0 h-full w-full object-contain" />
      </div>
    </aside>
  </main>;
}
