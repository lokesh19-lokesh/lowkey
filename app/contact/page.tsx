"use client";

import React, { useId, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const nameId = useId();
  const emailId = useId();
  const topicId = useId();
  const msgId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Skin Ritual Consultation");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) || !message.trim()) {
      setError(
        "Please complete your name, a valid email address (name@domain.com), and your inquiry."
      );
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section className="bg-ivory py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Atelier Concierge Details */}
        <div className="lg:col-span-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/80">
            Client Concierge
          </p>
          <h1 className="mt-2 font-serif text-5xl leading-tight text-charcoal">
            Atelier Consultation
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-charcoal/75 sm:text-base">
            Speak with our licensed estheticians and clinical nutrition specialists for bespoke ritual layering advice, order care, or private boutique appointments.
          </p>

          <dl className="mt-10 space-y-6 border-t border-beige pt-8 text-sm">
            <div className="flex items-start gap-3.5">
              <Mail
                className="mt-0.5 h-4 w-4 text-burgundy"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal/60">
                  Concierge Correspondence
                </dt>
                <dd className="mt-1 text-charcoal">concierge@lowkey-maison.com</dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone
                className="mt-0.5 h-4 w-4 text-burgundy"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal/60">
                  Private Client Line
                </dt>
                <dd className="mt-1 text-charcoal">
                  +41 44 580 24 10 · Mon–Sat, 9:00–19:00 CET
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin
                className="mt-0.5 h-4 w-4 text-burgundy"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal/60">
                  Flagship Ateliers
                </dt>
                <dd className="mt-1 text-charcoal">
                  14 Rue Saint-Honoré, Paris · Bahnhofstrasse 62, Zurich · Lavelle Road, Bengaluru
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Right: Validated Form */}
        <div className="lg:col-span-7">
          <div className="border border-beige bg-beige/25 p-7 sm:p-10">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="py-12 text-center"
              >
                <CheckCircle2
                  className="mx-auto h-10 w-10 text-burgundy"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <h2 className="mt-4 font-serif text-3xl text-charcoal">
                  Your Inquiry Has Been Received
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-charcoal/75">
                  Thank you, {name}. A LOWKEY formulation specialist will reply to {email} within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <label
                    htmlFor={nameId}
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-charcoal"
                  >
                    Full Name
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Camille Laurent"
                    className="luxury-field mt-2 h-12 w-full border border-charcoal/20 bg-ivory px-4 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor={emailId}
                      className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal"
                    >
                      Email Address
                    </label>
                    <span className="text-xs text-charcoal/55">
                      Format: name@domain.com
                    </span>
                  </div>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="camille@atelier.com"
                    className="luxury-field mt-2 h-12 w-full border border-charcoal/20 bg-ivory px-4 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor={topicId}
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-charcoal"
                  >
                    Consultation Topic
                  </label>
                  <select
                    id={topicId}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 h-12 w-full border border-charcoal/20 bg-ivory px-4 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  >
                    <option>Skin Ritual Consultation</option>
                    <option>Clinical Healthcare &amp; Supplement Pairing</option>
                    <option>Order Care &amp; Atelier Gifting</option>
                    <option>Press &amp; Private Appointments</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={msgId}
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-charcoal"
                  >
                    Message
                  </label>
                  <textarea
                    id={msgId}
                    name="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your skin goals, sensitivities, or inquiry..."
                    className="luxury-field mt-2 w-full border border-charcoal/20 bg-ivory p-4 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-burgundy focus:outline-none"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 text-xs text-[#9e1b32]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="h-13 w-full bg-burgundy text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:bg-burgundy-dark"
                >
                  Send to Atelier Concierge
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
