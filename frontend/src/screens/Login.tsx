// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Checkbox } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, AlertCircle, CheckCircle } = Icons;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SESSION = { endedAt: "21:14", idleMinutes: 30 };

const SPECIMEN = {
  quote: "Brown the butter further than feels right, then take it off the heat and count to ten.",
  source: "Cardamom buns, no. 12",
  edited: "edited 3 November",
};

const DiamondRule = ({ tone, className }) => (
  <div className={"flex items-center gap-3 " + (className || "")} aria-hidden="true">
    <span className="h-px flex-1" style={{ backgroundColor: tone, opacity: 0.55 }} />
    <span className="h-[7px] w-[7px] rotate-45 border" style={{ borderColor: tone }} />
    <span className="h-px flex-1" style={{ backgroundColor: tone, opacity: 0.55 }} />
  </div>
);

const Frame = ({ children, className }) => (
  <div className={"relative " + (className || "")}>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-[5px] border"
      style={{ borderColor: brand.primaryColor, opacity: 0.55 }}
    />
    <div className="relative border bg-white" style={{ borderColor: brand.accentColor }}>
      {children}
    </div>
  </div>
);

export default function Screen() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [keepSignedIn, setKeepSignedIn] = React.useState(true);
  const [fieldErrors, setFieldErrors] = React.useState({});
  const [formError, setFormError] = React.useState("");
  const [status, setStatus] = React.useState("idle"); // idle | checking | done
  const [noticeOpen, setNoticeOpen] = React.useState(true);

  const emailRef = React.useRef(null);
  const passwordRef = React.useRef(null);

  React.useEffect(() => {
    if (status !== "checking") return undefined;
    const t = setTimeout(() => {
      const ok = EMAIL_RE.test(email.trim()) && password.length >= 8;
      if (ok) {
        setStatus("done");
      } else {
        setStatus("idle");
        setFormError(
          "Those details do not match an account. Check the email address and the password, then try again. We do not say which of the two was wrong."
        );
      }
    }, 850);
    return () => clearTimeout(t);
  }, [status, email, password]);

  React.useEffect(() => {
    if (status !== "done") return undefined;
    const t = setTimeout(() => navigate("recipes"), 1300);
    return () => clearTimeout(t);
  }, [status]);

  const submit = (e) => {
    e.preventDefault();
    if (status !== "idle") return;
    const next = {};
    if (!email.trim()) next.email = "Enter the email address on your account.";
    else if (!EMAIL_RE.test(email.trim())) next.email = "This needs an @ and a domain, like nina@kolmas.fi";
    if (!password) next.password = "Enter your password.";
    setFieldErrors(next);
    setFormError("");
    if (next.email) {
      if (emailRef.current) emailRef.current.focus();
      return;
    }
    if (next.password) {
      if (passwordRef.current) passwordRef.current.focus();
      return;
    }
    setStatus("checking");
  };

  const ink = brand.primaryColor;
  const gild = brand.accentColor;
  const busy = status === "checking";

  const fieldStyle = (invalid) => ({
    border: "1px solid " + (invalid ? ink : brand.neutralColor),
    borderRadius: 0,
    backgroundColor: "white",
    color: ink,
    height: "48px",
    width: "100%",
    paddingLeft: "12px",
    paddingRight: "12px",
    fontFamily: brand.fontBody,
    fontSize: "16px",
    opacity: busy ? 0.6 : 1,
  });

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: brand.backgroundColor,
        fontFamily: brand.fontBody,
        color: ink,
        ["--ink"]: ink,
        ["--gild"]: gild,
      }}
    >
      <style>{`
        .rn-focus:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
        .rn-dark .rn-focus:focus-visible { outline-color: var(--gild); }
        .rn-rise { animation: rn-rise 220ms ease-out both; }
        @keyframes rn-rise { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .rn-beat { animation: rn-beat 900ms ease-in-out infinite; }
        @keyframes rn-beat { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .rn-rise, .rn-beat { animation: none !important; } }
      `}</style>

      <div className="mx-auto grid min-h-screen w-full max-w-6xl lg:grid-cols-2">
        {/* Left: the house panel */}
        <section
          className="rn-dark flex flex-col justify-between gap-8 px-6 py-10 sm:px-10 lg:py-16"
          style={{ backgroundColor: ink, color: brand.backgroundColor }}
        >
          <div>
            <h1
              className="text-2xl uppercase leading-tight sm:text-3xl"
              style={{ fontFamily: brand.fontHeading, letterSpacing: "0.32em", color: gild }}
            >
              Recipe Notes
            </h1>
            <DiamondRule tone={gild} className="mt-6 max-w-sm" />
            <p className="mt-6 max-w-sm text-base leading-relaxed" style={{ opacity: 0.88 }}>
              A private cookbook for one cook. Write it once, then correct it in the margins every
              time you make it again.
            </p>
          </div>

          <figure className="max-w-sm">
            <div className="border p-5" style={{ borderColor: gild }}>
              <blockquote className="text-base leading-relaxed" style={{ color: brand.backgroundColor }}>
                {SPECIMEN.quote}
              </blockquote>
              <figcaption
                className="mt-4 text-xs uppercase"
                style={{ letterSpacing: "0.18em", color: gild }}
              >
                {SPECIMEN.source}, {SPECIMEN.edited}
              </figcaption>
            </div>
          </figure>

          <p className="text-sm" style={{ opacity: 0.7 }}>
            Sessions close after{" "}
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{SESSION.idleMinutes}</span> minutes
            of quiet, on every device.
          </p>
        </section>

        {/* Right: the log in */}
        <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:py-16">
          <div className="w-full max-w-md">
            {noticeOpen && status !== "done" && (
              <div
                role="status"
                className="rn-rise mb-8 flex items-start gap-3 border bg-white px-4 py-3"
                style={{ borderColor: brand.neutralColor }}
              >
                <AlertCircle className="mt-[2px] h-5 w-5 shrink-0" aria-hidden="true" style={{ color: ink }} />
                <div className="flex-1">
                  <p className="text-sm font-semibold">Your session ended at <span style={{ fontVariantNumeric: "tabular-nums" }}>{SESSION.endedAt}</span></p>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: ink, opacity: 0.72 }}>
                    You were idle for {SESSION.idleMinutes} minutes, so we closed it. Log in to open
                    the recipe you were reading.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Dismiss session notice"
                  onClick={() => setNoticeOpen(false)}
                  className="rn-focus -mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center transition hover:opacity-60"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <Frame>
              <div className="px-6 py-8 sm:px-10 sm:py-10">
                {status === "done" ? (
                  <div className="rn-rise text-center">
                    <CheckCircle className="mx-auto h-8 w-8" aria-hidden="true" style={{ color: ink }} />
                    <h2
                      className="mt-5 text-xl uppercase"
                      style={{ fontFamily: brand.fontHeading, letterSpacing: "0.22em" }}
                    >
                      Welcome back
                    </h2>
                    <DiamondRule tone={gild} className="mx-auto mt-5 w-40" />
                    <p className="mt-5 text-sm leading-relaxed" style={{ color: ink, opacity: 0.72 }}>
                      Signed in as {email.trim()}. Opening your collection.
                    </p>
                    <Button
                      type="button"
                      onClick={() => navigate("recipes")}
                      className="rn-focus mt-7 h-12 w-full uppercase transition hover:opacity-90"
                      style={{
                        backgroundColor: ink,
                        color: gild,
                        borderRadius: 0,
                        letterSpacing: "0.2em",
                        fontFamily: brand.fontHeading,
                      }}
                    >
                      Open my recipes
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="text-center">
                      <h2
                        className="text-2xl uppercase"
                        style={{ fontFamily: brand.fontHeading, letterSpacing: "0.26em" }}
                      >
                        Log in
                      </h2>
                      <DiamondRule tone={gild} className="mx-auto mt-5 w-44" />
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="rn-rise mt-7 flex items-start gap-3 border px-4 py-3"
                        style={{ borderColor: ink, backgroundColor: brand.backgroundColor }}
                      >
                        <AlertCircle className="mt-[2px] h-5 w-5 shrink-0" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold">We could not log you in</p>
                          <p className="mt-1 text-sm leading-relaxed" style={{ opacity: 0.78 }}>
                            {formError}
                          </p>
                        </div>
                      </div>
                    )}

                    <form onSubmit={submit} noValidate className="mt-7 space-y-6">
                      <div>
                        <Label
                          htmlFor="login-email"
                          className="mb-2 block text-xs uppercase"
                          style={{ letterSpacing: "0.16em", color: ink }}
                        >
                          Email address
                        </Label>
                        <Input
                          id="login-email"
                          ref={emailRef}
                          type="email"
                          name="email"
                          autoComplete="email"
                          disabled={busy}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          aria-invalid={fieldErrors.email ? "true" : "false"}
                          aria-describedby={fieldErrors.email ? "login-email-error" : undefined}
                          className="rn-focus"
                          style={fieldStyle(Boolean(fieldErrors.email))}
                        />
                        {fieldErrors.email && (
                          <p id="login-email-error" className="mt-2 text-sm font-medium" style={{ color: ink }}>
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="mb-2 flex items-baseline justify-between gap-4">
                          <Label
                            htmlFor="login-password"
                            className="block text-xs uppercase"
                            style={{ letterSpacing: "0.16em", color: ink }}
                          >
                            Password
                          </Label>
                          <button
                            type="button"
                            aria-pressed={showPassword}
                            onClick={() => setShowPassword((v) => !v)}
                            className="rn-focus text-xs uppercase underline underline-offset-4 transition hover:opacity-70"
                            style={{ letterSpacing: "0.12em", color: ink, opacity: 0.8 }}
                          >
                            {showPassword ? "Hide password" : "Show password"}
                          </button>
                        </div>
                        <Input
                          id="login-password"
                          ref={passwordRef}
                          type={showPassword ? "text" : "password"}
                          name="password"
                          autoComplete="current-password"
                          disabled={busy}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          aria-invalid={fieldErrors.password ? "true" : "false"}
                          aria-describedby={fieldErrors.password ? "login-password-error" : undefined}
                          className="rn-focus"
                          style={fieldStyle(Boolean(fieldErrors.password))}
                        />
                        {fieldErrors.password && (
                          <p id="login-password-error" className="mt-2 text-sm font-medium" style={{ color: ink }}>
                            {fieldErrors.password}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <Checkbox
                          id="login-keep"
                          checked={keepSignedIn}
                          disabled={busy}
                          onChange={(e) =>
                            setKeepSignedIn(e && e.target ? e.target.checked : !keepSignedIn)
                          }
                          style={{ borderRadius: 0, accentColor: ink }}
                        />
                        <Label htmlFor="login-keep" className="text-sm leading-snug" style={{ color: ink }}>
                          Keep me logged in on this device
                        </Label>
                      </div>

                      <Button
                        type="submit"
                        disabled={busy}
                        className="rn-focus h-12 w-full uppercase transition hover:opacity-90 disabled:cursor-not-allowed"
                        style={{
                          backgroundColor: ink,
                          color: gild,
                          borderRadius: 0,
                          letterSpacing: "0.2em",
                          fontFamily: brand.fontHeading,
                          opacity: busy ? 0.75 : 1,
                        }}
                      >
                        {busy ? (
                          <span className="flex items-center justify-center gap-3">
                            <span
                              className="rn-beat h-[7px] w-[7px] rotate-45 border"
                              style={{ borderColor: gild }}
                              aria-hidden="true"
                            />
                            Checking details
                          </span>
                        ) : (
                          "Log in"
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </Frame>

            <div className="mt-8 text-center">
              <p className="text-sm" style={{ color: ink, opacity: 0.72 }}>
                Every recipe you save stays private to this account. Nobody else can open it, even
                with the link.
              </p>
              <DiamondRule tone={brand.neutralColor} className="mx-auto mt-6 w-48" />
              <p className="mt-6 text-sm" style={{ color: ink, opacity: 0.85 }}>
                No account yet?{" "}
                <button
                  type="button"
                  onClick={() => navigate("sign-up")}
                  className="rn-focus font-semibold uppercase underline underline-offset-4 transition hover:opacity-70"
                  style={{ letterSpacing: "0.12em", color: ink }}
                >
                  Create one
                </button>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
