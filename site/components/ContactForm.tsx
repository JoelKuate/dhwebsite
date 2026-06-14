"use client";
import { useState } from "react";

type Statut = "idle" | "envoi" | "ok" | "erreur";

export default function ContactForm() {
  const [statut, setStatut] = useState<Statut>("idle");
  const [erreur, setErreur] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data.nom?.trim() || !data.email?.trim() || !data.message?.trim()) {
      setStatut("erreur");
      setErreur("Merci de remplir tous les champs.");
      return;
    }
    setStatut("envoi");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.ok) {
        setStatut("ok");
        form.reset();
      } else {
        setStatut("erreur");
        setErreur(json.erreur ?? "Une erreur est survenue.");
      }
    } catch {
      setStatut("erreur");
      setErreur("Impossible d'envoyer le message. Réessayez ou écrivez-nous directement.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="nom" className="text-sm font-semibold">
          Nom
        </label>
        <input
          id="nom"
          name="nom"
          required
          className="mt-1 w-full rounded-md border border-neutral-300 px-4 py-3 text-sm focus:border-ink focus:outline-none"
          placeholder="Votre nom"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-md border border-neutral-300 px-4 py-3 text-sm focus:border-ink focus:outline-none"
          placeholder="vous@entreprise.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1 w-full rounded-md border border-neutral-300 px-4 py-3 text-sm focus:border-ink focus:outline-none"
          placeholder="Parlez-nous de votre projet…"
        />
      </div>
      <button
        type="submit"
        disabled={statut === "envoi"}
        className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-[#2b8fe6] disabled:opacity-60"
      >
        {statut === "envoi" ? "Envoi en cours…" : "Envoyer le message"}
      </button>
      {statut === "ok" && (
        <p className="text-sm font-medium text-green-700">
          Message envoyé — nous revenons vers vous sous 24h ouvrées.
        </p>
      )}
      {statut === "erreur" && <p className="text-sm font-medium text-accent">{erreur}</p>}
    </form>
  );
}
