"use client";

import { useState } from "react";
import { brand } from "@/lib/data";
import type { Locale } from "@/lib/locale";

export function ContactForm({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const who = organization.trim() ? `${name.trim()} (${organization.trim()})` : name.trim();
    const text = en
      ? `Hi, I am ${who}. ${message.trim()}`
      : `Hola, soy ${who}. ${message.trim()}`;
    window.open(`${brand.whatsappUrl}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  const field =
    "mt-2 w-full border border-black/15 bg-white px-3 py-3 text-[16px] text-[#151515] outline-none focus:border-primary";

  return (
    <form onSubmit={submit} className="max-w-xl space-y-5">
      <label className="block text-[13px] font-semibold uppercase tracking-[0.14em]">
        {en ? "Name" : "Nombre"}
        <input required name="name" value={name} onChange={(event) => setName(event.target.value)} className={field} />
      </label>
      <label className="block text-[13px] font-semibold uppercase tracking-[0.14em]">
        {en ? "Organization" : "Organización"}
        <input name="organization" value={organization} onChange={(event) => setOrganization(event.target.value)} className={field} />
      </label>
      <label className="block text-[13px] font-semibold uppercase tracking-[0.14em]">
        {en ? "What do you need?" : "Qué necesitas"}
        <textarea required name="message" rows={5} value={message} onChange={(event) => setMessage(event.target.value)} className={field} />
      </label>
      <div className="flex flex-wrap gap-3 pt-2">
        <button type="submit" className="btn-solid inline-flex">
          {en ? "Continue on WhatsApp" : "Seguir por WhatsApp"}
        </button>
        <a href={`mailto:${brand.email}`} className="btn-outline inline-flex">
          {brand.email}
        </a>
      </div>
    </form>
  );
}
