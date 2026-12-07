"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/contact-info";
import { submitLead } from "@/lib/submit-lead";

interface IndustriesFormProps {
  heading?: string;
  image?: string;
  imageAlt?: string;
}

export function IndustriesForm({
  heading = "We’re Here to Help Your Business Thrive",
  image = "/images/uploads/2024/12/contact-hulm-e1733839029157.png",
  imageAlt = "Contact Hulm"
}: IndustriesFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "submitted" | "failed">("idle");
  const [fallbackUrl, setFallbackUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = new FormData(e.currentTarget);
    const firstName = String(form.get("firstName") || "").trim();
    const lastName = String(form.get("lastName") || "").trim();
    const name = [firstName, lastName].filter(Boolean).join(" ");
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const website = String(form.get("website") || "").trim();
    const message = String(form.get("message") || "").trim();
    const honeypot = String(form.get("company_website") || "");

    const combinedMessage = [website ? `Website: ${website}` : "", message].filter(Boolean).join("\n");

    setStatus("sending");
    const ok = await submitLead({
      name,
      email: email || undefined,
      phone,
      message: combinedMessage || undefined,
      source: "industries",
      company_website: honeypot,
    });

    if (ok) {
      setStatus("submitted");
      return;
    }

    setFallbackUrl(
      whatsappUrl(`Hi Hulm, I'd like to get in touch.\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\n${combinedMessage}`),
    );
    setStatus("failed");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      {/* Left Column: Image */}
      <div className="flex items-center justify-center order-2 lg:order-1">
        <img
          src={image}
          alt={imageAlt}
          className="w-full max-w-lg h-auto object-contain drop-shadow-lg"
          loading="lazy"
        />
      </div>

      {/* Right Column: Form */}
      <div className="bg-white p-8 md:p-10 rounded-2xl border border-border shadow-elevation-2 relative order-1 lg:order-2">
        <h3 className="text-2xl md:text-3xl font-bold text-text mb-6">
          {heading}
        </h3>

        {status === "submitted" ? (
          <div className="p-6 bg-primary/10 border border-primary/20 rounded-2xl text-center">
            <h4 className="text-xl font-bold text-primary mb-2">Thank you!</h4>
            <p className="text-text-muted">Your request has been received. Our team will contact you shortly.</p>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
              <label htmlFor="industries-company-website">Company website</label>
              <input id="industries-company-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">First Name</label>
                <input
                  name="firstName"
                  type="text"
                  required
                  placeholder="Enter Your First Name"
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background-muted/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">Last Name</label>
                <input
                  name="lastName"
                  type="text"
                  placeholder="Enter Your Last Name"
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background-muted/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background-muted/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">Phone</label>
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="Phone"
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background-muted/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-muted mb-1">Website URL</label>
              <input
                name="website"
                type="url"
                placeholder="Business website URL"
                className="w-full h-12 px-4 rounded-xl border border-border bg-background-muted/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-muted mb-1">Message</label>
              <textarea
                name="message"
                rows={4}
                placeholder="Say something..."
                className="w-full p-4 rounded-xl border border-border bg-background-muted/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-sm resize-none"
              />
            </div>

            {status === "failed" ? (
              <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                We couldn&apos;t send the form just now.{" "}
                <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:opacity-80">
                  Send via WhatsApp instead
                </a>
              </div>
            ) : null}

            <Button
              type="submit"
              size="lg"
              disabled={status === "sending"}
              className="w-full h-12 bg-primary hover:bg-primary-hover text-white text-base font-semibold shadow-md transition-all"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
