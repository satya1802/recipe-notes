// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const PRODUCT = "Recipe notes";
const SCREEN = "Create account";
const REGISTERED_EMAILS = ["mira.okonkwo@fastmail.com", "jonas.lindqvist@posteo.net"];

export default function Screen() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState({});
  const [done, setDone] = React.useState(false);
  const frame = { border: `1px solid ${brand.accentColor}`, outline: `1px solid ${brand.primaryColor}`, outlineOffset: 3, borderRadius: brand.radius };
  const caps = { fontFamily: brand.fontHeading, textTransform: "uppercase", letterSpacing: "0.3em" };
  const rule = (
    <div aria-hidden className="flex items-center gap-3">
      <span className="h-px flex-1" style={{ backgroundColor: brand.accentColor }} />
      <span className="text-xs" style={{ color: brand.accentColor }}>◆</span>
      <span className="h-px flex-1" style={{ backgroundColor: brand.accentColor }} />
    </div>
  );

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      next.email = "Enter an email address in the form cook@example.com.";
    } else if (REGISTERED_EMAILS.indexOf(trimmed.toLowerCase()) !== -1) {
      next.email = "That email is already registered. Log in instead.";
    }
    if (password.length < 8) {
      next.password = "Use 8 characters or more. You have " + password.length + ".";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6" style={{ color: brand.primaryColor, fontFamily: brand.fontBody }}>
      <main className="w-full max-w-md p-10 text-center" style={frame}>
        <p aria-hidden className="text-sm tracking-[0.5em]" style={{ color: brand.accentColor }}>◆ ◆ ◆</p>
        <h1 className="mt-4 text-2xl" style={caps}>{PRODUCT}</h1>
        <p className="mt-2 text-[10px] uppercase tracking-[0.35em]" style={{ color: brand.neutralColor }}>{SCREEN}</p>
        <div className="mt-6">{rule}</div>
        {done ? (
          <div className="mt-8">
            <p role="status" className="text-lg" style={caps}>Collection opened</p>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: brand.neutralColor }}>
              {email.trim()} is now yours alone. There are no recipes in it yet, so the first card is waiting to be written.
            </p>
            <button
              type="button"
              onClick={() => navigate("recipes")}
              className="mt-7 h-12 w-full text-xs transition-opacity duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{ ...caps, backgroundColor: brand.primaryColor, color: brand.accentColor, borderRadius: brand.radius, outlineColor: brand.primaryColor }}
            >
              Go to my recipes
            </button>
          </div>
        ) : (
          <form className="mt-8 space-y-5 text-left" onSubmit={handleSubmit} noValidate>
            <div className="space-y-2">
              <label htmlFor="ga-email" className="block text-[10px] uppercase tracking-[0.25em]" style={{ color: brand.neutralColor }}>Email address</label>
              <input
                id="ga-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={errors.email ? "true" : undefined}
                aria-describedby={errors.email ? "ga-email-error" : undefined}
                className="h-11 w-full bg-transparent px-3 text-center text-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ border: `1px solid ${brand.accentColor}`, borderRadius: brand.radius, color: brand.primaryColor, outlineColor: brand.primaryColor }}
              />
              {errors.email ? (
                <p id="ga-email-error" className="flex items-start justify-center gap-2 text-xs leading-relaxed" style={{ color: brand.primaryColor }}>
                  <Icons.AlertCircle aria-hidden className="mt-px h-3.5 w-3.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              ) : null}
            </div>
            <div className="space-y-2">
              <label htmlFor="ga-password" className="block text-[10px] uppercase tracking-[0.25em]" style={{ color: brand.neutralColor }}>Password, 8 characters or more</label>
              <input
                id="ga-password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={errors.password ? "true" : undefined}
                aria-describedby={errors.password ? "ga-password-error" : undefined}
                className="h-11 w-full bg-transparent px-3 text-center text-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ border: `1px solid ${brand.accentColor}`, borderRadius: brand.radius, color: brand.primaryColor, outlineColor: brand.primaryColor, fontVariantNumeric: "tabular-nums" }}
              />
              {errors.password ? (
                <p id="ga-password-error" className="flex items-start justify-center gap-2 text-xs leading-relaxed" style={{ color: brand.primaryColor, fontVariantNumeric: "tabular-nums" }}>
                  <Icons.AlertCircle aria-hidden className="mt-px h-3.5 w-3.5 shrink-0" />
                  <span>{errors.password}</span>
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              className="h-12 w-full text-xs transition-opacity duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{ ...caps, backgroundColor: brand.primaryColor, color: brand.accentColor, borderRadius: brand.radius, outlineColor: brand.primaryColor }}
            >
              Create account
            </button>
          </form>
        )}
        <p className="mt-7 text-[10px] uppercase tracking-[0.25em]" style={{ color: brand.neutralColor }}>
          Already cooking with us? <button type="button" onClick={() => navigate("login")} className="underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" style={{ color: brand.accentColor, outlineColor: brand.primaryColor }}>Log in</button>
        </p>
      </main>
    </div>
  );
}
