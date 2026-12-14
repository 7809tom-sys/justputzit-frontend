import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/lib/supabase";
import { track } from "@/lib/analytics";
import { useSEO } from "@/hooks/useSEO";
import { siteUrl } from "@shared/site";
import { SIGNUP_CITIES, cityWaitlistMailto, type SignupCityValue } from "@shared/cities";
import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { Eye, EyeOff, MapPin, Shield } from "lucide-react";
import { toast } from "sonner";

const LAUNCH_CITY_VALUES = SIGNUP_CITIES.map((c) => c.value) as SignupCityValue[];
const WAITLIST_HREF = cityWaitlistMailto({ name: "your city" });

/** Launch cities can be pre-selected from a city landing page (`/signup?city=milwaukee`). */
function resolveInitialCity(): SignupCityValue {
  if (typeof window === "undefined") return "milwaukee";
  const requested = new URLSearchParams(window.location.search).get("city")?.trim().toLowerCase();
  // Accept the city-page slugs as well as the form values so links cannot drift.
  const normalized = requested === "milwaukee-wi" ? "milwaukee" : requested === "waukesha-wi" ? "waukesha" : requested;
  return LAUNCH_CITY_VALUES.includes(normalized as SignupCityValue)
    ? (normalized as SignupCityValue)
    : "milwaukee";
}

export default function SignUp() {
  useSEO({
    title: "Create your free account — Just Putzit",
    description: "Join Just Putzit free. Live in Milwaukee and Waukesha, with a short chat with Sally, our AI guide, then local matches and public plan ideas.",
    canonical: siteUrl("/signup"),
    robots: "noindex, follow",
  });
  const { isAuthenticated, loading } = useAuth();
  const [, navigate] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState<SignupCityValue>(resolveInitialCity);
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [registerPending, setRegisterPending] = useState(false);
  const [googlePending, setGooglePending] = useState(false);

  useEffect(() => {
    if (!loading && isAuthenticated) navigate("/");
  }, [loading, isAuthenticated]);

  async function register() {
    setRegisterPending(true);
    track("signup_submitted", { city });
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name.trim(), claimed_city: city },
        emailRedirectTo: `${window.location.origin}/onboarding`,
      },
    });
    setRegisterPending(false);
    if (error) {
      if (error.message.toLowerCase().includes("already")) {
        setErrors({ email: "This email is already registered. Try logging in." });
      } else {
        toast.error(error.message || "Registration failed. Please try again.");
      }
      track("signup_failed", { city, reason: error.message.toLowerCase().includes("already") ? "already_registered" : "error" });
      return;
    }
    if (!data.session) {
      // Email confirmation is on: the account becomes usable after the link in the email is opened.
      track("signup_succeeded", { city, confirmation_required: true });
      toast.success("Check your email to confirm your account, then log in.");
      navigate("/login");
      return;
    }
    track("signup_succeeded", { city, confirmation_required: false });
    toast.success("Welcome to Just Putzit! Let's get you set up.");
    navigate("/onboarding");
  }

  async function signupWithGoogle() {
    setGooglePending(true);
    track("google_signup_started", { city });
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/` },
    });
    if (error) {
      setGooglePending(false);
      toast.error(error.message || "Google sign-up failed. Please try again.");
      track("signup_failed", { city, reason: "google_oauth" });
    }
    // With no error the browser is redirected to Google; keep the button disabled while that happens.
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.includes("@")) e.email = "Valid email required";
    if (password.length < 8) e.password = "Password must be at least 8 characters";
    if (!agreedToTerms) e.terms = "Please agree to the Terms and Privacy Policy to create an account.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    void register();
  }

  if (loading) return null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-orange-950/10">
      <div className="w-full max-w-md space-y-5">
        <div className="text-center space-y-2">
          <Link href="/" aria-label="Back to Just Putzit home" className="mx-auto inline-flex justify-center">
            <img
              src="/brand/justputzit-logo-transparent_def33678.png"
              alt="Just Putzit"
              className="h-14 w-auto object-contain"
            />
          </Link>
          <h1 className="text-3xl font-display font-bold">Create your free account</h1>
          <p className="text-muted-foreground text-sm">Start with a public plan, not an endless chat.</p>
        </div>

        <Card className="border-border/50 shadow-xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl">Join Just Putzit</CardTitle>
            <CardDescription>
              Live in Milwaukee &amp; Waukesha. After sign-up, you’ll have a short chat with Sally, our AI guide, then see local matches and plan ideas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              variant="outline"
              className="w-full bg-background"
              onClick={signupWithGoogle}
              disabled={googlePending || registerPending}
            >
              {googlePending ? "Connecting to Google..." : "Continue with Google"}
            </Button>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              By continuing, you agree to our{" "}
              <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-orange-500 underline hover:text-orange-400">Terms</a> and{" "}
              <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-orange-500 underline hover:text-orange-400">Privacy Policy</a>.
            </p>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">or sign up with email</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="space-y-1">
                <Label htmlFor="name">Your name</Label>
                <Input
                  id="name"
                  placeholder="First name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  autoComplete="given-name"
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  autoComplete="email"
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>

              {/* Password */}
              <div className="space-y-1">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    autoComplete="new-password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
              </div>

              {/* City */}
              <div className="space-y-1">
                <Label className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-orange-500" />
                  Your city
                </Label>
                <Select value={city} onValueChange={v => setCity(v as SignupCityValue)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SIGNUP_CITIES.map(c => (
                      <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground flex items-start gap-1">
                  <Shield className="mt-0.5 w-3 h-3 shrink-0" />
                  We’ll ask you to check your location during setup so plans stay local.
                </p>
                <p className="text-xs text-muted-foreground">
                  Outside Milwaukee or Waukesha?{" "}
                  <a href={WAITLIST_HREF} className="text-orange-600 underline hover:text-orange-500">
                    Email us to join your city’s waitlist
                  </a>.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-start gap-2">
                  <Checkbox
                    id="agree-terms"
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
                    aria-label="I agree to the Terms and Privacy Policy"
                  />
                  <Label htmlFor="agree-terms" className="text-sm font-normal leading-snug">
                    I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400 underline">Terms</a> and <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400 underline">Privacy Policy</a>
                  </Label>
                </div>
                {errors.terms && <p className="text-xs text-destructive">{errors.terms}</p>}
              </div>

              <Button
                type="submit"
                className="w-full gradient-sally text-white font-semibold"
                disabled={registerPending || googlePending}
              >
                {registerPending ? "Creating account..." : "Create my account"}
              </Button>
            </form>

            <div className="mt-4 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-orange-500 hover:text-orange-400 font-medium">
                Log in
              </Link>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          Sally is an AI guide—never a fake member profile. Real plans start in public places, and report and block tools are available in the app.
        </p>
      </div>
    </div>
  );
}
