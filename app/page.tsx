"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaEye, FaEyeSlash, FaHandshake, FaLayerGroup, FaShieldAlt, FaUsers, FaWallet } from "react-icons/fa";
import { signIn, signOut, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { markSessionTabActive } from "@/lib/session-tab";
import { getAuthRedirectUrl } from "@/lib/auth-redirect-url";

const BLOCKED_MESSAGE = "You are blocked by admin. Contact customer support for help.";
/** Hero headline / brand line */
const BRAND_SLOGAN = "Let your network work for you";
const COUNTRIES = [
  { name: "Afghanistan", code: "+93" },
  { name: "Albania", code: "+355" },
  { name: "Algeria", code: "+213" },
  { name: "Andorra", code: "+376" },
  { name: "Angola", code: "+244" },
  { name: "Antigua and Barbuda", code: "+1" },
  { name: "Argentina", code: "+54" },
  { name: "Armenia", code: "+374" },
  { name: "Australia", code: "+61" },
  { name: "Austria", code: "+43" },
  { name: "Azerbaijan", code: "+994" },
  { name: "Bahamas", code: "+1" },
  { name: "Bahrain", code: "+973" },
  { name: "Bangladesh", code: "+880" },
  { name: "Barbados", code: "+1" },
  { name: "Belarus", code: "+375" },
  { name: "Belgium", code: "+32" },
  { name: "Belize", code: "+501" },
  { name: "Benin", code: "+229" },
  { name: "Bhutan", code: "+975" },
  { name: "Bolivia", code: "+591" },
  { name: "Bosnia and Herzegovina", code: "+387" },
  { name: "Botswana", code: "+267" },
  { name: "Brazil", code: "+55" },
  { name: "Brunei", code: "+673" },
  { name: "Bulgaria", code: "+359" },
  { name: "Burkina Faso", code: "+226" },
  { name: "Burundi", code: "+257" },
  { name: "Cabo Verde", code: "+238" },
  { name: "Cambodia", code: "+855" },
  { name: "Cameroon", code: "+237" },
  { name: "Canada", code: "+1" },
  { name: "Central African Republic", code: "+236" },
  { name: "Chad", code: "+235" },
  { name: "Chile", code: "+56" },
  { name: "China", code: "+86" },
  { name: "Colombia", code: "+57" },
  { name: "Comoros", code: "+269" },
  { name: "Congo", code: "+242" },
  { name: "Costa Rica", code: "+506" },
  { name: "Croatia", code: "+385" },
  { name: "Cuba", code: "+53" },
  { name: "Cyprus", code: "+357" },
  { name: "Czech Republic", code: "+420" },
  { name: "Denmark", code: "+45" },
  { name: "Djibouti", code: "+253" },
  { name: "Dominica", code: "+1" },
  { name: "Dominican Republic", code: "+1" },
  { name: "Ecuador", code: "+593" },
  { name: "Egypt", code: "+20" },
  { name: "El Salvador", code: "+503" },
  { name: "Equatorial Guinea", code: "+240" },
  { name: "Eritrea", code: "+291" },
  { name: "Estonia", code: "+372" },
  { name: "Eswatini", code: "+268" },
  { name: "Ethiopia", code: "+251" },
  { name: "Fiji", code: "+679" },
  { name: "Finland", code: "+358" },
  { name: "France", code: "+33" },
  { name: "Gabon", code: "+241" },
  { name: "Gambia", code: "+220" },
  { name: "Georgia", code: "+995" },
  { name: "Germany", code: "+49" },
  { name: "Ghana", code: "+233" },
  { name: "Greece", code: "+30" },
  { name: "Grenada", code: "+1" },
  { name: "Guatemala", code: "+502" },
  { name: "Guinea", code: "+224" },
  { name: "Guinea-Bissau", code: "+245" },
  { name: "Guyana", code: "+592" },
  { name: "Haiti", code: "+509" },
  { name: "Honduras", code: "+504" },
  { name: "Hungary", code: "+36" },
  { name: "Iceland", code: "+354" },
  { name: "India", code: "+91" },
  { name: "Indonesia", code: "+62" },
  { name: "Iran", code: "+98" },
  { name: "Iraq", code: "+964" },
  { name: "Ireland", code: "+353" },
  { name: "Israel", code: "+972" },
  { name: "Italy", code: "+39" },
  { name: "Jamaica", code: "+1" },
  { name: "Japan", code: "+81" },
  { name: "Jordan", code: "+962" },
  { name: "Kazakhstan", code: "+7" },
  { name: "Kenya", code: "+254" },
  { name: "Kiribati", code: "+686" },
  { name: "Kuwait", code: "+965" },
  { name: "Kyrgyzstan", code: "+996" },
  { name: "Laos", code: "+856" },
  { name: "Latvia", code: "+371" },
  { name: "Lebanon", code: "+961" },
  { name: "Lesotho", code: "+266" },
  { name: "Liberia", code: "+231" },
  { name: "Libya", code: "+218" },
  { name: "Liechtenstein", code: "+423" },
  { name: "Lithuania", code: "+370" },
  { name: "Luxembourg", code: "+352" },
  { name: "Madagascar", code: "+261" },
  { name: "Malawi", code: "+265" },
  { name: "Malaysia", code: "+60" },
  { name: "Maldives", code: "+960" },
  { name: "Mali", code: "+223" },
  { name: "Malta", code: "+356" },
  { name: "Marshall Islands", code: "+692" },
  { name: "Mauritania", code: "+222" },
  { name: "Mauritius", code: "+230" },
  { name: "Mexico", code: "+52" },
  { name: "Micronesia", code: "+691" },
  { name: "Moldova", code: "+373" },
  { name: "Monaco", code: "+377" },
  { name: "Mongolia", code: "+976" },
  { name: "Montenegro", code: "+382" },
  { name: "Morocco", code: "+212" },
  { name: "Mozambique", code: "+258" },
  { name: "Myanmar", code: "+95" },
  { name: "Namibia", code: "+264" },
  { name: "Nauru", code: "+674" },
  { name: "Nepal", code: "+977" },
  { name: "Netherlands", code: "+31" },
  { name: "New Zealand", code: "+64" },
  { name: "Nicaragua", code: "+505" },
  { name: "Niger", code: "+227" },
  { name: "Nigeria", code: "+234" },
  { name: "North Korea", code: "+850" },
  { name: "North Macedonia", code: "+389" },
  { name: "Norway", code: "+47" },
  { name: "Oman", code: "+968" },
  { name: "Pakistan", code: "+92" },
  { name: "Palau", code: "+680" },
  { name: "Panama", code: "+507" },
  { name: "Papua New Guinea", code: "+675" },
  { name: "Paraguay", code: "+595" },
  { name: "Peru", code: "+51" },
  { name: "Philippines", code: "+63" },
  { name: "Poland", code: "+48" },
  { name: "Portugal", code: "+351" },
  { name: "Qatar", code: "+974" },
  { name: "Romania", code: "+40" },
  { name: "Russia", code: "+7" },
  { name: "Rwanda", code: "+250" },
  { name: "Saint Kitts and Nevis", code: "+1" },
  { name: "Saint Lucia", code: "+1" },
  { name: "Saint Vincent and the Grenadines", code: "+1" },
  { name: "Samoa", code: "+685" },
  { name: "San Marino", code: "+378" },
  { name: "Sao Tome and Principe", code: "+239" },
  { name: "Saudi Arabia", code: "+966" },
  { name: "Senegal", code: "+221" },
  { name: "Serbia", code: "+381" },
  { name: "Seychelles", code: "+248" },
  { name: "Sierra Leone", code: "+232" },
  { name: "Singapore", code: "+65" },
  { name: "Slovakia", code: "+421" },
  { name: "Slovenia", code: "+386" },
  { name: "Solomon Islands", code: "+677" },
  { name: "Somalia", code: "+252" },
  { name: "South Africa", code: "+27" },
  { name: "South Korea", code: "+82" },
  { name: "South Sudan", code: "+211" },
  { name: "Spain", code: "+34" },
  { name: "Sri Lanka", code: "+94" },
  { name: "Sudan", code: "+249" },
  { name: "Suriname", code: "+597" },
  { name: "Sweden", code: "+46" },
  { name: "Switzerland", code: "+41" },
  { name: "Syria", code: "+963" },
  { name: "Taiwan", code: "+886" },
  { name: "Tajikistan", code: "+992" },
  { name: "Tanzania", code: "+255" },
  { name: "Thailand", code: "+66" },
  { name: "Timor-Leste", code: "+670" },
  { name: "Togo", code: "+228" },
  { name: "Tonga", code: "+676" },
  { name: "Trinidad and Tobago", code: "+1" },
  { name: "Tunisia", code: "+216" },
  { name: "Turkey", code: "+90" },
  { name: "Turkmenistan", code: "+993" },
  { name: "Tuvalu", code: "+688" },
  { name: "Uganda", code: "+256" },
  { name: "Ukraine", code: "+380" },
  { name: "United Arab Emirates", code: "+971" },
  { name: "United Kingdom", code: "+44" },
  { name: "United States", code: "+1" },
  { name: "Uruguay", code: "+598" },
  { name: "Uzbekistan", code: "+998" },
  { name: "Vanuatu", code: "+678" },
  { name: "Vatican City", code: "+39" },
  { name: "Venezuela", code: "+58" },
  { name: "Vietnam", code: "+84" },
  { name: "Yemen", code: "+967" },
  { name: "Zambia", code: "+260" },
  { name: "Zimbabwe", code: "+263" }
];

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasRefParam = Boolean((searchParams.get("ref") ?? "").trim());
  const { data: session } = useSession();
  const [authOpen, setAuthOpen] = useState(true);
  const [authMode, setAuthMode] = useState<"login" | "signup" | "forgot">("login");
  const [authMessage, setAuthMessage] = useState<string>("");
  const [authLoading, setAuthLoading] = useState(false);
  const [signupStep, setSignupStep] = useState<"form" | "otp">("form");
  const [forgotStep, setForgotStep] = useState<"email" | "otp" | "reset">("email");
  const [signupResendCooldown, setSignupResendCooldown] = useState(0);
  const authFormRef = useRef<HTMLFormElement>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [fullName, setFullName] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [nationalNumber, setNationalNumber] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [referrerCode, setReferrerCode] = useState("");
  const [referrerName, setReferrerName] = useState("");
  const [referrerLookupLoading, setReferrerLookupLoading] = useState(false);
  const [referrerLookupMessage, setReferrerLookupMessage] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const blockedNoticeHandledRef = useRef(false);
  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(""), 2200);
    return () => clearTimeout(t);
  }, [toastMessage]);
  const testimonialsData = [
    {
      initials: "JM",
      name: "James Mitchell",
      city: "Austin, TX",
      text: "I'm in Texas and the member dashboard just clicks—showing my left and right legs to prospects took one screen share. No guesswork on where people sit in the tree.",
    },
    {
      initials: "SR",
      name: "Sarah Rivera",
      city: "Miami, FL",
      text: "Signed up with my sponsor's link from Florida; OTP and profile setup were quick. I check balances and team activity on my phone between errands—everything's in one place.",
    },
    {
      initials: "DK",
      name: "David Kim",
      city: "Seattle, WA",
      text: "Funding my wallet and requesting payouts felt straightforward. The plan spells out how deep commissions run, so my group in the Pacific Northwest isn't asking me the same questions twice.",
    },
  ];
  const [tIndex, setTIndex] = useState(0);
  const faqsData = [
    {
      q: "What is a binary MLM structure?",
      a: "Each member may place up to two people on their front line (left and right). Downline levels grow under those legs; the tree can be viewed many levels deep depending on platform settings.",
    },
    {
      q: "How many levels appear in the app?",
      a: "The network tree can display up to 33 levels so you can understand depth and placement. What counts for bonuses follows the official compensation rules in your back office.",
    },
    {
      q: "Which levels pay commissions?",
      a: "Commission-eligible depth is capped at the first 20 levels unless the company publishes a different rule. Deeper levels may show for structure only.",
    },
    {
      q: "How do I register?",
      a: "Use Sign Up with a valid email and, if you were invited, your referrer’s code so you are placed correctly in the binary tree.",
    },
    {
      q: "How do deposits and withdrawals work?",
      a: "Members fund their wallet and request withdrawals according to the platform’s verification and approval flow. Admins process approved payouts per policy.",
    },
    {
      q: "Can I use this on a phone?",
      a: "Yes. The member and admin experiences are responsive so you can review your team and account on mobile browsers.",
    },
  ];
  const [showPassword, setShowPassword] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<number[]>([]);
  const toggleFaq = (i: number) =>
    setOpenFaqs((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  useEffect(() => {
    if (!authOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [authOpen]);

  useEffect(() => {
    const ref = (searchParams.get("ref") ?? "").trim();
    if (ref) {
      setReferrerCode(ref.toUpperCase());
      return;
    }
    setReferrerCode("");
    setReferrerName("");
    setReferrerLookupMessage("");
  }, [searchParams]);

  useEffect(() => {
    if (authMode !== "signup" || !hasRefParam) return;
    const code = referrerCode.trim().toUpperCase();
    if (!code) {
      setReferrerName("");
      setReferrerLookupMessage("");
      setReferrerLookupLoading(false);
      return;
    }
    const timer = window.setTimeout(async () => {
      setReferrerLookupLoading(true);
      setReferrerLookupMessage("");
      try {
        const res = await fetch(`/api/auth/register?referrerCode=${encodeURIComponent(code)}`, {
          cache: "no-store",
        });
        const data = (await res.json()) as any;
        if (!res.ok) {
          setReferrerName("");
          setReferrerLookupMessage(typeof data?.error === "string" ? data.error : "Referrer not found");
          return;
        }
        setReferrerName(typeof data?.fullName === "string" ? data.fullName : "");
      } catch {
        setReferrerName("");
        setReferrerLookupMessage("Referrer lookup failed");
      } finally {
        setReferrerLookupLoading(false);
      }
    }, 150);

    return () => window.clearTimeout(timer);
  }, [authMode, hasRefParam, referrerCode]);

  useEffect(() => {
    const blocked = (searchParams.get("blocked") ?? "").trim();
    if (blocked !== "1") {
      blockedNoticeHandledRef.current = false;
      return;
    }
    if (blockedNoticeHandledRef.current) return;
    blockedNoticeHandledRef.current = true;
    setAuthMode("login");
    setAuthOpen(true);
    setAuthMessage(BLOCKED_MESSAGE);
  }, [searchParams]);

  useEffect(() => {
    if (!authOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAuthOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [authOpen]);

  useEffect(() => {
    if (signupResendCooldown <= 0) return;
    const t = window.setInterval(() => {
      setSignupResendCooldown((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [signupResendCooldown]);

  const openLogin = () => {
    setAuthMessage("");
    setAuthMode("login");
    setSignupStep("form");
    setOtpCode("");
    setSignupResendCooldown(0);
    setAuthOpen(true);
  };

  const openSignup = () => {
    setAuthMessage("");
    setAuthMode("signup");
    setSignupStep("form");
    setOtpCode("");
    setSignupResendCooldown(0);
    setAuthOpen(true);
  };

  const isSignupForm = authMode === "signup" && signupStep === "form";

  return (
    <div className="min-h-screen max-w-[100vw] overflow-x-hidden bg-transparent font-sans text-foreground selection:bg-primary/25 selection:text-foreground">
      <header className="sticky top-0 z-40 border-b border-ring/50 bg-background/75 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="group flex min-w-0 items-center gap-3">
              <img
                src="/finalLogo.png"
                alt="Dazzle Posh"
                className="h-9 w-auto shrink-0 object-contain sm:h-10"
              />
              <span className="hidden truncate text-sm font-semibold tracking-tight text-foreground sm:inline">Dazzle Posh</span>
            </Link>
            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
              <Link
                href="/about"
                className="rounded-full px-3 py-1.5 text-sm font-medium text-subtext transition hover:bg-muted hover:text-foreground"
              >
                About
              </Link>
              <Link
                href="/terms"
                className="rounded-full px-3 py-1.5 text-sm font-medium text-subtext transition hover:bg-muted hover:text-foreground"
              >
                Terms
              </Link>
              <a
                href="#how-it-works"
                className="rounded-full px-3 py-1.5 text-sm font-medium text-subtext transition hover:bg-muted hover:text-foreground"
              >
                How it works
              </a>
              <a
                href="#faqs"
                className="rounded-full px-3 py-1.5 text-sm font-medium text-subtext transition hover:bg-muted hover:text-foreground"
              >
                FAQs
              </a>
              <a
                href="#testimonials"
                className="rounded-full px-3 py-1.5 text-sm font-medium text-subtext transition hover:bg-muted hover:text-foreground"
              >
                Stories
              </a>
            </nav>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 sm:inline-flex">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" aria-hidden />
                <span className="text-[11px] font-medium uppercase tracking-wide text-emerald-200/90">Live</span>
              </div>
              {session?.user ? (
                <>
                  <button
                    type="button"
                    onClick={() => router.push(session.user.status === "admin" ? "/admin" : "/dashboard")}
                    className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-[0_1px_3px_rgba(252,72,28,0.12)] ring-1 ring-primary/35 transition hover:bg-primary-hover"
                  >
                    Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: getAuthRedirectUrl("/") })}
                    className="inline-flex items-center justify-center rounded-full border border-ring bg-card/80 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={openLogin}
                    className="inline-flex items-center justify-center rounded-full border border-ring bg-card/80 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={openSignup}
                    className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-[0_1px_3px_rgba(252,72,28,0.12)] ring-1 ring-primary/35 transition hover:bg-primary-hover"
                  >
                    Sign up
                  </button>
                </>
              )}
            </div>
          </div>
          <nav
            className="-mx-1 flex gap-1 overflow-x-auto pb-1 md:hidden"
            aria-label="Page sections"
          >
            <Link href="/about" className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-subtext ring-1 ring-transparent hover:bg-muted hover:text-foreground">
              About
            </Link>
            <Link href="/terms" className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-subtext ring-1 ring-transparent hover:bg-muted hover:text-foreground">
              Terms
            </Link>
            <a href="#how-it-works" className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-subtext hover:bg-muted hover:text-foreground">
              How it works
            </a>
            <a href="#faqs" className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-subtext hover:bg-muted hover:text-foreground">
              FAQs
            </a>
            <a href="#testimonials" className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-subtext hover:bg-muted hover:text-foreground">
              Stories
            </a>
          </nav>
        </div>
      </header>

      <section className="relative isolate overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
        <div
          className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/20 blur-[100px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-24 top-40 h-64 w-64 rounded-full bg-orange-light/15 blur-[90px]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-medium text-orange-light">
            Binary MLM · member-first platform
          </p>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <h1 className="font-display max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-heading-primary sm:text-5xl lg:text-[3.25rem]">
                {BRAND_SLOGAN}
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-subtext sm:text-lg">
                Sponsor two front-line partners, grow a deep organisation, and track commissions in one place—aligned with plan rules and transparent wallet flows.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openSignup}
                  className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-on-primary shadow-[0_4px_24px_rgba(252,72,28,0.25)] ring-1 ring-primary/40 transition hover:bg-primary-hover"
                >
                  Create free account
                </button>
                <a
                  className="inline-flex items-center justify-center rounded-full border border-ring bg-card/60 px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition hover:bg-muted"
                  href="#how-it-works"
                >
                  How it works
                </a>
              </div>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card/95 to-background-alt/90 p-5 ring-1 ring-primary/10 transition hover:border-primary/35">
                  <FaUsers className="mb-3 text-lg text-primary" aria-hidden />
                  <div className="text-xs font-medium uppercase tracking-wide text-subtext">Direct slots</div>
                  <div className="mt-1 text-3xl font-semibold tabular-nums text-foreground">2</div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card/95 to-background-alt/90 p-5 ring-1 ring-primary/10 transition hover:border-primary/35">
                  <FaLayerGroup className="mb-3 text-lg text-primary" aria-hidden />
                  <div className="text-xs font-medium uppercase tracking-wide text-subtext">Pay depth</div>
                  <div className="mt-1 text-3xl font-semibold tabular-nums text-foreground">20</div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card/95 to-background-alt/90 p-5 ring-1 ring-primary/10 transition hover:border-primary/35">
                  <FaHandshake className="mb-3 text-lg text-primary" aria-hidden />
                  <div className="text-xs font-medium uppercase tracking-wide text-subtext">Legs</div>
                  <div className="mt-1 text-2xl font-semibold text-foreground">Left &amp; right</div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card/95 to-background-alt/90 p-5 ring-1 ring-primary/10 transition hover:border-primary/35">
                  <FaShieldAlt className="mb-3 text-lg text-primary" aria-hidden />
                  <div className="text-xs font-medium uppercase tracking-wide text-subtext">Structure</div>
                  <div className="mt-1 text-2xl font-semibold text-foreground">Binary</div>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-b from-card/90 via-card/70 to-background-alt/95 p-1 shadow-[0_24px_80px_rgba(0,0,0,0.35)] ring-1 ring-primary/15">
              <div className="rounded-[1.35rem] bg-card/90 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-primary/90">Comp plan</div>
                    <h2 className="mt-1 text-xl font-semibold text-foreground sm:text-2xl">At a glance</h2>
                  </div>
                  <FaWallet className="h-8 w-8 shrink-0 text-primary/80" aria-hidden />
                </div>
                <ul className="mt-8 space-y-3">
                  <li className="flex items-center justify-between gap-4 rounded-2xl border border-ring/80 bg-muted/50 px-4 py-3">
                    <span className="text-sm text-subtext">Directs per member</span>
                    <span className="text-lg font-semibold tabular-nums">2</span>
                  </li>
                  <li className="flex items-center justify-between gap-4 rounded-2xl border border-ring/80 bg-muted/50 px-4 py-3">
                    <span className="text-sm text-subtext">Tree view depth</span>
                    <span className="text-lg font-semibold">Up to 33</span>
                  </li>
                  <li className="flex items-center justify-between gap-4 rounded-2xl border border-ring/80 bg-muted/50 px-4 py-3">
                    <span className="text-sm text-subtext">Typical commission depth</span>
                    <span className="text-lg font-semibold">1–20</span>
                  </li>
                </ul>
                <div className="mt-6 rounded-2xl border border-dashed border-primary/35 bg-primary/5 p-5">
                  <p className="text-sm leading-relaxed text-subtext">
                    Payouts follow the official compensation plan. Deeper rows in the tree may be shown for placement and reporting only.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="rounded-3xl border border-ring/60 bg-gradient-to-br from-background-alt/80 via-card/40 to-background-alt/90 p-6 shadow-inner ring-1 ring-ring/50 sm:p-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-heading-secondary">How it works</h2>
            <p className="mt-3 text-base leading-relaxed text-subtext">
              Get placed in the binary tree, fund your wallet when needed, and build balanced volume on both legs—bonuses follow the plan published in your back office.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            <div className="relative overflow-hidden rounded-2xl border border-l-4 border-l-primary border-ring/70 bg-card/80 p-6 shadow-sm transition hover:border-ring hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">1</div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Join &amp; placement</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtext">
                Sign up with a referrer code so you are placed left or right in their binary tree.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-l-4 border-l-primary border-ring/70 bg-card/80 p-6 shadow-sm transition hover:border-ring hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">2</div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Grow the network</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtext">
                Your organisation can extend many levels; eligible bonuses are usually counted on the first 20 levels per policy.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-l-4 border-l-primary border-ring/70 bg-card/80 p-6 shadow-sm transition hover:border-ring hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">3</div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Wallet &amp; payouts</h3>
              <p className="mt-2 text-sm leading-relaxed text-subtext">
                Deposit, earn commissions, and withdraw through verification and admin approval—same flow on desktop or mobile.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openSignup}
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-[0_1px_3px_rgba(252,72,28,0.12)] ring-1 ring-primary/35 transition hover:bg-primary-hover"
            >
              Join now
            </button>
            <a
              className="inline-flex items-center justify-center rounded-full border border-ring bg-muted/60 px-6 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
              href="#faqs"
            >
              Read FAQs
            </a>
          </div>
        </div>
      </section>

      <section id="faqs" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-ring/70 bg-gradient-to-b from-card/90 to-background-alt/95 p-6 sm:p-10">
          <h2 className="text-3xl font-semibold tracking-tight text-heading-secondary">FAQs</h2>
          <p className="mt-2 max-w-xl text-sm text-subtext">Straight answers about the binary structure, payouts, and using the platform.</p>
          <div className="mt-8 divide-y divide-ring/80 rounded-2xl border border-ring/60 bg-muted/30">
            {faqsData.map((item, i) => {
              const open = openFaqs.includes(i);
              return (
                <div key={i} className="px-1">
                  <button
                    type="button"
                    onClick={() => toggleFaq(i)}
                    className="flex w-full items-start justify-between gap-4 px-4 py-4 text-left sm:px-5 sm:py-5"
                    aria-expanded={open}
                  >
                    <span className="text-base font-medium leading-snug text-foreground">{item.q}</span>
                    <span
                      className={`mt-0.5 shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ring-1 transition ${
                        open ? "bg-primary/15 text-primary ring-primary/30" : "bg-card text-subtext ring-ring"
                      }`}
                    >
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-4 text-sm leading-relaxed text-subtext sm:px-5">{item.a}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="rounded-3xl border border-ring/60 bg-card/40 p-6 sm:p-10">
          <h2 className="text-3xl font-semibold tracking-tight text-heading-secondary">Member stories</h2>
          <p className="mt-2 text-sm text-subtext">What members across the U.S. say about onboarding and day-to-day use.</p>
          <div className="mt-8 relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-muted/80 to-background-alt/90 shadow-inner">
            <div
              className="flex w-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${tIndex * 100}%)` }}
            >
              {testimonialsData.map((t, i) => (
                <div key={i} className="w-full shrink-0 p-5 sm:p-10 sm:px-16">
                  <blockquote className="relative rounded-2xl border border-ring/50 bg-card/70 p-6 shadow-sm sm:p-8">
                    <span className="absolute left-6 top-4 font-display text-4xl leading-none text-primary/25" aria-hidden>
                      “
                    </span>
                    <div className="relative flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-base font-bold text-on-primary shadow-md">
                        {t.initials}
                      </div>
                      <div>
                        <cite className="not-italic text-base font-semibold text-foreground">{t.name}</cite>
                        <div className="text-xs text-subtext">{t.city}</div>
                      </div>
                    </div>
                    <p className="relative mt-5 text-sm leading-relaxed text-subtext">{t.text}</p>
                  </blockquote>
                </div>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setTIndex(i)}
                  className={`h-2.5 w-2.5 rounded-full transition ${tIndex === i ? "bg-primary shadow-[0_0_8px_rgba(252,72,28,0.45)]" : "bg-ring hover:bg-subtext/50"}`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
            <div className="absolute inset-y-0 left-0 flex items-center">
              <button
                type="button"
                onClick={() => setTIndex((idx) => (idx - 1 + testimonialsData.length) % testimonialsData.length)}
                className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ring/80 bg-card/90 text-lg text-foreground shadow-sm transition hover:bg-muted"
                aria-label="Previous"
              >
                ‹
              </button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center">
              <button
                type="button"
                onClick={() => setTIndex((idx) => (idx + 1) % testimonialsData.length)}
                className="mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ring/80 bg-card/90 text-lg text-foreground shadow-sm transition hover:bg-muted"
                aria-label="Next"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-ring/60 bg-background-alt/40">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-12">
            <div>
              <div className="flex items-center gap-3">
                <img src="/finalLogo.png" alt="Dazzle Posh" className="h-10 w-auto object-contain" />
                <span className="text-lg font-semibold text-foreground">Dazzle Posh</span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-subtext">
                A binary networking experience with clear placement, wallet tools, and support for growing both legs responsibly.
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-subtext">Explore</div>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link href="/about" className="text-foreground/90 transition hover:text-primary">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-foreground/90 transition hover:text-primary">
                    Terms &amp; conditions
                  </Link>
                </li>
                <li>
                  <a href="#how-it-works" className="text-foreground/90 transition hover:text-primary">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="text-foreground/90 transition hover:text-primary">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-subtext">Account</div>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <button type="button" onClick={openLogin} className="text-left text-foreground/90 transition hover:text-primary">
                    Log in
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("signup");
                      setAuthOpen(true);
                    }}
                    className="text-left text-foreground/90 transition hover:text-primary"
                  >
                    Create account
                  </button>
                </li>
                <li>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                    Platform live
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ring/50 pt-8 text-center text-xs text-subtext sm:flex-row sm:text-left">
            <span>© {new Date().getFullYear()} Dazzle Posh. All rights reserved.</span>
            <span className="max-w-md sm:text-right">Participation is subject to terms, verification, and regional rules.</span>
          </div>
        </div>
      </footer>

      {authOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
          role="dialog"
          aria-modal="true"
          aria-label={authMode === "login" ? "Login" : "Sign up"}
        >
          <button
            type="button"
            onClick={() => setAuthOpen(false)}
            className="absolute inset-0 bg-background/95 backdrop-blur-2xl backdrop-saturate-50 dark:bg-neutral-950/95"
            aria-label="Close"
          />
          {toastMessage ? (
            <div className="ui-card fixed right-6 top-6 z-50 rounded-2xl px-4 py-3 text-sm font-medium text-foreground">
              {toastMessage}
            </div>
          ) : null}
          <div className={`relative w-full ui-card rounded-3xl p-6 transition-all duration-300 ${isSignupForm ? "max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar" : "max-w-md"}`}>
            <div className="flex justify-center">
              <img
                src="/finalLogo.png"
                alt="Dazzle Posh"
                className="h-12 w-auto max-w-[min(100%,240px)] object-contain sm:h-14"
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <div className="text-2xl font-semibold">
                  {authMode === "login" ? "Login" : 
                   authMode === "signup" ? "Create Account" : 
                   "Reset Password"}
                </div>
                <div className="mt-1 text-sm text-subtext">
                  {authMode === "login" ? "Access your account." : 
                   authMode === "signup" ? "Create a new account." : 
                   "Reset your password."}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAuthOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted text-foreground ring-1 ring-ring transition hover:bg-secondary"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1 ring-1 ring-ring">
              <button
                type="button"
                onClick={() => {
                  setAuthMessage("");
                  setAuthMode("login");
                  setSignupStep("form");
                  setForgotStep("email");
                  setOtpCode("");
                }}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${authMode === "login" ? "ui-card text-foreground" : "text-subtext hover:text-foreground"}`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMessage("");
                  setAuthMode("signup");
                  setSignupStep("form");
                  setForgotStep("email");
                  setOtpCode("");
                }}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${authMode === "signup" ? "ui-card text-foreground" : "text-subtext hover:text-foreground"}`}
              >
                Sign Up
              </button>
            </div>

            <form
              ref={authFormRef}
              className="mt-6 grid gap-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (authLoading) return;
                setAuthMessage("");
                setAuthLoading(true);
                try {
                  if (authMode === "login") {
                    if (!email.trim()) { setAuthMessage("Email is required"); setAuthLoading(false); return; }
                    if (!password.trim()) { setAuthMessage("Password is required"); setAuthLoading(false); return; }

                    const result = await signIn("credentials", {
                      email,
                      password,
                      redirect: false,
                    });
                    if (result?.error) {
                      try {
                        const statusRes = await fetch("/api/auth/account-status", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ email }),
                        });
                        const statusData = (await statusRes.json()) as any;
                        if (statusData?.status === "blocked") {
                          setAuthMessage(typeof statusData?.message === "string" ? statusData.message : BLOCKED_MESSAGE);
                          return;
                        }
                      } catch {}
                      setAuthMessage("Invalid credentials");
                      return;
                    }
                    markSessionTabActive();
                    setAuthOpen(false);
                    router.push("/dashboard");
                    return;
                  }

                  if (authMode === "forgot") {
                    if (forgotStep === "email") {
                      if (!email.trim()) { setAuthMessage("Email is required"); setAuthLoading(false); return; }
                      const otpRes = await fetch("/api/user/request-otp", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email, purpose: "password_reset" }),
                      });
                      const otpData = (await otpRes.json()) as any;
                      if (!otpRes.ok) {
                        setAuthMessage(typeof otpData?.error === "string" ? otpData.error : "OTP request failed");
                        return;
                      }
                      setForgotStep("otp");
                      setAuthMessage("OTP sent to your email. Please enter the code.");
                      return;
                    }

                    if (forgotStep === "otp") {
                      if (!otpCode.trim()) { setAuthMessage("OTP is required"); setAuthLoading(false); return; }
                      const verifyRes = await fetch("/api/user/verify-otp", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email, purpose: "password_reset", code: otpCode }),
                      });
                      const verifyData = (await verifyRes.json()) as any;
                      if (!verifyRes.ok) {
                        setAuthMessage(typeof verifyData?.error === "string" ? verifyData.error : "OTP verification failed");
                        return;
                      }
                      setForgotStep("reset");
                      setAuthMessage("OTP verified. Please enter your new password.");
                      return;
                    }

                    if (forgotStep === "reset") {
                      if (!newPassword.trim()) { setAuthMessage("New password is required"); setAuthLoading(false); return; }
                      if (!confirmNewPassword.trim()) { setAuthMessage("Please confirm your password"); setAuthLoading(false); return; }
                      if (newPassword !== confirmNewPassword) {
                        setAuthMessage("New passwords do not match");
                        return;
                      }
                      const resetRes = await fetch("/api/user/reset-password", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email, newPassword, code: otpCode }),
                      });
                      const resetData = (await resetRes.json()) as any;
                      if (!resetRes.ok) {
                        setAuthMessage(typeof resetData?.error === "string" ? resetData.error : "Password reset failed");
                        return;
                      }
                      setToastMessage("Password updated");
                      toast.success("Password updated");
                      setAuthMessage("Password reset successfully. You can now login with your new password.");
                      setAuthMode("login");
                      setForgotStep("email");
                      setNewPassword("");
                      setConfirmNewPassword("");
                      setOtpCode("");
                      return;
                    }
                  }

                  if (authMode === "signup") {
                    if (signupStep === "form") {
                      // Explicit field validation
                      if (!fullName.trim()) { setAuthMessage("Full name is required"); return; }
                      if (!email.trim()) { setAuthMessage("Email address is required"); return; }
                      if (!country.trim()) { setAuthMessage("Please select a country"); return; }
                      if (!nationalNumber.trim()) { setAuthMessage("Mobile number is required"); return; }
                      if (!password.trim()) { setAuthMessage("Password is required"); return; }
                      if (!confirmPassword.trim()) { setAuthMessage("Please confirm your password"); return; }

                      if (password !== confirmPassword) {
                        setAuthMessage("Passwords do not match");
                        return;
                      }
                      if (!acceptedTerms) {
                        setAuthMessage("Please agree to the terms and conditions");
                        return;
                      }
                      if (hasRefParam && referrerCode.trim() && !referrerName.trim()) {
                        setAuthMessage("Please enter a valid referral code");
                        return;
                      }
                      setOtpCode("");
                      setSignupStep("otp");
                      setAuthMessage("Creating your account and sending the code…");
                      const phoneFull = `${countryCode} ${nationalNumber}`.trim();
                      const regRes = await fetch("/api/auth/register", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          fullName,
                          phone: phoneFull,
                          country,
                          email,
                          password,
                          referrerCode: hasRefParam && referrerCode.trim() ? referrerCode.trim().toUpperCase() : undefined,
                          acceptedTerms,
                        }),
                      });
                      const regData = (await regRes.json()) as any;
                      if (!regRes.ok) {
                        setSignupStep("form");
                        setAuthMessage(typeof regData?.error === "string" ? regData.error : "Signup failed");
                        return;
                      }
                      if (regData?.otpSent === true) {
                        setSignupResendCooldown(60);
                        setAuthMessage("OTP sent to your email. Enter the code below.");
                        return;
                      }
                      const otpRes = await fetch("/api/user/request-otp", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email, purpose: "registration" }),
                      });
                      const otpData = (await otpRes.json()) as any;
                      if (!otpRes.ok) {
                        setSignupStep("form");
                        setAuthMessage(typeof otpData?.error === "string" ? otpData.error : "Failed to send OTP");
                        return;
                      }
                      setSignupResendCooldown(60);
                      setAuthMessage("OTP sent to your email. Enter the code below.");
                      return;
                    }

                    if (!otpCode.trim()) { setAuthMessage("OTP is required"); setAuthLoading(false); return; }
                    const verifyRes = await fetch("/api/user/verify-otp", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ email, purpose: "registration", code: otpCode }),
                    });
                    const verifyData = (await verifyRes.json()) as any;
                    if (!verifyRes.ok) {
                      setAuthMessage(typeof verifyData?.error === "string" ? verifyData.error : "OTP verification failed");
                      return;
                    }
                    const result = await signIn("credentials", { email, password, redirect: false });
                    if (result?.error) {
                      setAuthMessage("Account created, but login failed");
                      return;
                    }
                    markSessionTabActive();
                    setSignupResendCooldown(0);
                    setAuthOpen(false);
                    router.push("/dashboard");
                  }
                } finally {
                  setAuthLoading(false);
                }
              }}
            >
              {isSignupForm ? (
                <>
                  {hasRefParam ? (
                    <>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="grid gap-2">
                          <span className="text-sm font-medium text-foreground">Referral code</span>
                          <input
                            type="text"
                            value={referrerCode}
                            readOnly
                            className="h-11 w-full rounded-2xl bg-background px-4 text-sm uppercase text-foreground ring-1 ring-ring outline-none"
                            placeholder="SAMAR786"
                          />
                        </label>
                        <label className="grid gap-2">
                          <span className="text-sm font-medium text-foreground">Referral name</span>
                          <input
                            type="text"
                            value={referrerLookupLoading ? "Loading..." : referrerName}
                            readOnly
                            className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none"
                            placeholder="Referral name"
                          />
                        </label>
                      </div>
                      {referrerLookupMessage ? <div className="text-xs text-red-500">{referrerLookupMessage}</div> : null}
                    </>
                  ) : null}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2">
                      <span className="text-sm font-medium text-foreground">Full name</span>
                      <input
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none focus:ring-2 focus:ring-primary/30"
                        placeholder="Your full name"
                      />
                    </label>
                    <label className="grid gap-2">
                      <span className="text-sm font-medium text-foreground">Email address</span>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none focus:ring-2 focus:ring-primary/30"
                        placeholder="name@email.com"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2">
                      <span className="text-sm font-medium text-foreground">Country</span>
                      <select
                        required
                        value={country}
                        onChange={(e) => {
                          const selectedCountry = e.target.value;
                          setCountry(selectedCountry);
                          const dialCode = COUNTRIES.find(c => c.name === selectedCountry)?.code || "";
                          setCountryCode(dialCode);
                        }}
                        className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none focus:ring-2 focus:ring-primary/30"
                      >
                        <option value="">Select country</option>
                        {COUNTRIES.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name} ({c.code})
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="grid gap-2">
                      <span className="text-sm font-medium text-foreground">Mobile Number</span>
                      <div className="flex h-11 w-full items-center rounded-2xl bg-background text-foreground ring-1 ring-ring focus-within:ring-2 focus-within:ring-primary/30">
                        <span className="px-4 text-sm text-subtext">{countryCode || "+--"}</span>
                        <input
                          required
                          type="tel"
                          value={nationalNumber}
                          onChange={(e) => {
                            const filtered = e.target.value.replace(/[^0-9\s]/g, "");
                            setNationalNumber(filtered);
                          }}
                          className="flex-1 bg-transparent px-1 text-sm outline-none"
                          placeholder="300 1234567"
                        />
                      </div>
                    </label>
                  </div>
                </>
              ) : null}

              {(authMode === "login" || (authMode === "forgot" && forgotStep === "email")) ? (
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Email</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="name@email.com"
                  />
                </label>
              ) : null}

              {(authMode === "login" || isSignupForm) ? (
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Password</span>
                  <div className="relative">
                    <input
                      required
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center px-4 text-subtext"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </label>
              ) : null}

              {isSignupForm ? (
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Confirm password</span>
                  <div className="relative">
                    <input
                      required
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none focus:ring-2 focus:ring-primary/30"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center px-4 text-subtext"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </label>
              ) : null}

              {isSignupForm ? (
                <label className="flex items-start gap-3 rounded-2xl bg-muted px-4 py-3 text-sm text-foreground ring-1 ring-ring">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-ring"
                  />
                  <span>I agree to the terms and conditions</span>
                </label>
              ) : null}

              {((authMode === "signup" && signupStep === "otp") || (authMode === "forgot" && forgotStep === "otp")) ? (
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">OTP Code</span>
                  <input
                    required
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    disabled={authLoading}
                    value={otpCode}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, "").slice(0, 6);
                      setOtpCode(v);
                      if (authLoading) return;
                      const otpStep =
                        (authMode === "signup" && signupStep === "otp") ||
                        (authMode === "forgot" && forgotStep === "otp");
                      if (v.length === 6 && otpStep) {
                        window.setTimeout(() => authFormRef.current?.requestSubmit(), 0);
                      }
                    }}
                    className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60"
                    placeholder="123456"
                  />
                </label>
              ) : null}
              {authMode === "signup" && signupStep === "otp" ? (
                <button
                  type="button"
                  disabled={authLoading || signupResendCooldown > 0}
                  onClick={async () => {
                    if (!email.trim() || signupResendCooldown > 0) return;
                    setAuthMessage("");
                    setAuthLoading(true);
                    try {
                      const otpRes = await fetch("/api/user/request-otp", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email, purpose: "registration" }),
                      });
                      const otpData = (await otpRes.json()) as any;
                      if (!otpRes.ok) {
                        setAuthMessage(typeof otpData?.error === "string" ? otpData.error : "Failed to send OTP");
                        return;
                      }
                      setSignupResendCooldown(60);
                      setAuthMessage("OTP sent again. Check your email.");
                    } finally {
                      setAuthLoading(false);
                    }
                  }}
                  className="w-full rounded-2xl bg-muted py-2.5 text-sm font-medium text-foreground ring-1 ring-ring transition hover:bg-muted/80 disabled:opacity-50"
                >
                  {signupResendCooldown > 0 ? `Resend OTP in ${signupResendCooldown}s` : "Resend OTP"}
                </button>
              ) : null}

              {authMode === "forgot" && forgotStep === "reset" ? (
                <>
                  <label className="grid gap-2">
                    <span className="text-sm font-medium text-foreground">New Password</span>
                    <div className="relative">
                      <input
                        required
                        type={showPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none focus:ring-2 focus:ring-primary/30"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 flex items-center px-4 text-subtext"
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                  </label>
                  <label className="grid gap-2">
                    <span className="text-sm font-medium text-foreground">Confirm New Password</span>
                    <div className="relative">
                      <input
                        required
                        type={showPassword ? "text" : "password"}
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        className="h-11 w-full rounded-2xl bg-background px-4 text-sm text-foreground ring-1 ring-ring outline-none focus:ring-2 focus:ring-primary/30"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 flex items-center px-4 text-subtext"
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                  </label>
                </>
              ) : null}

              {authMessage ? (
                <div className="rounded-2xl bg-muted p-4 text-sm text-subtext ring-1 ring-ring">{authMessage}</div>
              ) : null}

              <button
                type="submit"
                disabled={authLoading}
                className="mt-1 inline-flex h-11 w-full items-center justify-center rounded-2xl bg-primary text-sm font-semibold text-on-primary shadow-[0_1px_3px_rgba(252,72,28,0.08)] ring-1 ring-primary/30 transition hover:bg-primary-hover disabled:opacity-60"
              >
                {authMode === "login" ? "Login" : 
                 authMode === "signup" ? (signupStep === "form" ? "Create an account" : "Verify OTP") : 
                 forgotStep === "email" ? "Next" :
                 forgotStep === "otp" ? "Verify OTP" : "Update Password"}
              </button>

              <div className="text-center text-sm text-subtext">
                {authMode === "login" ? (
                  <>
                    <button type="button" onClick={openSignup} className="font-medium text-foreground underline underline-offset-4">
                      New here? Create an account
                    </button>
                    <div className="mt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setAuthMessage("");
                          setAuthMode("forgot");
                          setForgotStep("email");
                          setOtpCode("");
                          setNewPassword("");
                          setConfirmNewPassword("");
                        }}
                        className="font-medium text-foreground underline underline-offset-4"
                      >
                        Forgot your password?
                      </button>
                    </div>
                  </>
                ) : authMode === "signup" ? (
                  <button type="button" onClick={openLogin} className="font-medium text-foreground underline underline-offset-4">
                    Already have an account? Login
                  </button>
                ) : (
                  <button type="button" onClick={openLogin} className="font-medium text-foreground underline underline-offset-4">
                    Back to Login
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-transparent" />}>
      <HomeContent />
    </Suspense>
  );
}
