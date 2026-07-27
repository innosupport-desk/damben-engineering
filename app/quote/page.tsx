"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { CONTACT, SERVICES } from "@/lib/data";

type QuoteForm = {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
};

const inputCls =
  "w-full rounded-[10px] border border-navy/15 bg-white px-4 py-3 text-[0.95rem] placeholder:text-ink-soft/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 transition";
const labelCls =
  "block font-mono text-[0.68rem] tracking-[0.16em] uppercase text-ink-soft mb-1.5";
const errCls = "mt-1 text-[0.8rem] text-red-600";

export default function QuotePage() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<QuoteForm>();
  const [sent, setSent] = useState(false);

  const buildMessage = (d: QuoteForm) =>
    `Quote Request — Damben Nig. Limited%0A%0AName: ${encodeURIComponent(
      d.name
    )}%0APhone: ${encodeURIComponent(d.phone)}%0AEmail: ${encodeURIComponent(
      d.email || "—"
    )}%0AService: ${encodeURIComponent(
      d.service
    )}%0ALocation: ${encodeURIComponent(
      d.location
    )}%0A%0ADetails:%0A${encodeURIComponent(d.message)}`;

  const onSubmit = (d: QuoteForm) => {
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      `Quote Request — ${d.service}`
    )}&body=${buildMessage(d)}`;
    setSent(true);
  };

  const onWhatsApp = () => {
    const d = getValues();
    window.open(
      `https://wa.me/2347031312639?text=${buildMessage(d)}`,
      "_blank",
      "noopener"
    );
    setSent(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Request a Quote"
        title="Get a free, transparent quote"
        lead="Tell us about your project and we'll respond with clear advice and an itemized quote — no hidden costs."
      />
      <section className="section bg-paper">
        <div className="container-site max-w-[760px]">
          <Reveal className="card p-6 sm:p-10">
            {sent && (
              <div className="mb-7 flex items-start gap-3 rounded-[10px] bg-green-50 border border-green-200 px-4 py-3.5 text-green-800 text-[0.92rem]">
                <CheckCircle2 size={20} className="shrink-0 mt-0.5" />
                <span>
                  Your request is on its way. If your email or WhatsApp app
                  didn&rsquo;t open, call us directly on{" "}
                  <a
                    href={`tel:${CONTACT.phones[0].tel}`}
                    className="font-semibold underline"
                  >
                    {CONTACT.phones[0].label}
                  </a>
                  .
                </span>
              </div>
            )}
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className={labelCls}>
                    Full name *
                  </label>
                  <input
                    id="name"
                    className={inputCls}
                    placeholder="Your name"
                    {...register("name", { required: "Please enter your name" })}
                  />
                  {errors.name && <p className={errCls}>{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className={labelCls}>
                    Phone number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className={inputCls}
                    placeholder="e.g. 0803 000 0000"
                    {...register("phone", {
                      required: "Please enter a phone number",
                      minLength: { value: 7, message: "Enter a valid phone number" },
                    })}
                  />
                  {errors.phone && (
                    <p className={errCls}>{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className={labelCls}>
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={inputCls}
                    placeholder="you@example.com"
                    {...register("email", {
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className={errCls}>{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="service" className={labelCls}>
                    Service needed *
                  </label>
                  <select
                    id="service"
                    className={inputCls}
                    defaultValue=""
                    {...register("service", {
                      required: "Please choose a service",
                    })}
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Other / Civil Works">
                      Other / Civil Works
                    </option>
                  </select>
                  {errors.service && (
                    <p className={errCls}>{errors.service.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="location" className={labelCls}>
                    Project location *
                  </label>
                  <input
                    id="location"
                    className={inputCls}
                    placeholder="Town / LGA / State"
                    {...register("location", {
                      required: "Please tell us where the project is",
                    })}
                  />
                  {errors.location && (
                    <p className={errCls}>{errors.location.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelCls}>
                    Project details *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className={inputCls}
                    placeholder="Describe your project — site conditions, water need, area to pave, timeline…"
                    {...register("message", {
                      required: "Please add a short description",
                    })}
                  />
                  {errors.message && (
                    <p className={errCls}>{errors.message.message}</p>
                  )}
                </div>
              </div>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <button
                  type="submit"
                  className="btn bg-gold text-navy-deep shadow-[0_10px_30px_rgba(199,154,59,0.28)] hover:bg-gold-soft hover:-translate-y-0.5"
                >
                  <Send size={16} /> Send by Email
                </button>
                <button
                  type="button"
                  onClick={handleSubmit(onWhatsApp)}
                  className="btn bg-[#1FA855] text-white hover:brightness-105 hover:-translate-y-0.5"
                >
                  <MessageCircle size={16} /> Send via WhatsApp
                </button>
              </div>
              <p className="mt-4 text-[0.82rem] text-ink-soft">
                Sending opens your email or WhatsApp app with the request
                pre-filled — nothing is stored on this website.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
