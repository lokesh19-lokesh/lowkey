"use client";

import React, { useId, useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterSection() {
  const emailId = useId();
  const hintId = useId();
  const errorId = useId();

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorText, setErrorText] = useState("");

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setStatus("error");
      setErrorText(
        "Enter an email address in the format name@domain.com."
      );
      return;
    }
    setStatus("success");
    setErrorText("");
  };

  const handleBlur = () => {
    if (!email.trim()) return;
    if (!validateEmail(email)) {
      setStatus("error");
      setErrorText(
        "Enter an email address in the format name@domain.com."
      );
    } else {
      setStatus("idle");
      setErrorText("");
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-t border-beige bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/80">
            The Private Dispatch
          </p>
          <h2
            id="newsletter-heading"
            className="mt-3 font-serif text-4xl leading-tight text-charcoal sm:text-5xl"
          >
            Receive Quiet Releases & Clinical Notes
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Join the LOWKEY Atelier journal for early access to limited botanical harvests, seasonal formulations, and dermatology monographs.
          </p>

          {status === "success" ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 inline-flex items-center gap-3 border border-burgundy/25 bg-beige/45 px-6 py-4 text-sm text-charcoal"
            >
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-burgundy"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>
                Welcome to the Maison. Your 10% Atelier privilege code{" "}
                <strong className="font-medium text-burgundy">LOWKEY10</strong>{" "}
                is ready.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 max-w-lg text-left"
            >
              <div className="mb-2 flex items-baseline justify-between">
                <label
                  htmlFor={emailId}
                  className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal"
                >
                  Email Address
                </label>
                <span id={hintId} className="text-xs text-charcoal/55">
                  Format: name@domain.com
                </span>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
                <div className="flex-1">
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error" && validateEmail(e.target.value)) {
                        setStatus("idle");
                        setErrorText("");
                      }
                    }}
                    onBlur={handleBlur}
                    aria-invalid={status === "error" ? "true" : "false"}
                    aria-describedby={
                      status === "error" ? `${hintId} ${errorId}` : hintId
                    }
                    placeholder="camille@atelier.com"
                    className={`luxury-field h-13 w-full border bg-ivory px-4 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none ${
                      status === "error"
                        ? "user-invalid-fallback border-[#9e1b32]"
                        : "border-charcoal/25 focus:border-burgundy"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-13 shrink-0 items-center justify-center gap-2 bg-burgundy px-7 text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:bg-burgundy-dark"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div
                id={errorId}
                role="alert"
                aria-live="polite"
                className={`luxury-error-msg mt-2 items-center gap-1.5 text-xs text-[#9e1b32] ${
                  status === "error" ? "!flex" : ""
                }`}
              >
                {status === "error" && (
                  <>
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errorText}</span>
                  </>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
