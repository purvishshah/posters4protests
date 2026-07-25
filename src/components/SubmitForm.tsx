"use client";

import { useState, type FormEvent } from "react";

const LANGUAGES = ["English", "Hindi", "Marathi", "Tamil", "Bengali", "Other"];
const URGENCY = ["Within a week", "Within 2-3 days", "Tomorrow", "No rush"];

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-md border-2 border-black bg-white px-3 py-2 text-sm outline-none focus:border-[#e0342c]";
const labelClasses = "text-sm font-semibold text-black";

export default function SubmitForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setStatus("error");
        setError(json.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border-2 border-black bg-white p-8 text-center shadow-[4px_4px_0_0_#000]">
        <h2 className="font-display text-2xl">Got it!</h2>
        <p className="mt-3 text-zinc-700">
          Thanks for sharing your idea. We&apos;ve sent you a confirmation
          email — a volunteer designer will pick this up soon and send you a
          print-ready poster.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border-2 border-black px-5 py-2 text-sm font-bold uppercase tracking-wide hover:bg-black hover:text-white"
        >
          Submit another idea
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-lg border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#000] sm:p-8"
    >
      {/* Honeypot — hidden from real users, bots tend to fill every field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClasses} htmlFor="quote">
          Your quote or idea *
        </label>
        <textarea
          id="quote"
          name="quote"
          required
          minLength={3}
          maxLength={2000}
          rows={4}
          placeholder="What do you want your poster to say?"
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClasses} htmlFor="context">
          Any context for the designer? (optional)
        </label>
        <textarea
          id="context"
          name="context"
          maxLength={2000}
          rows={3}
          placeholder="Which protest or cause is this for? Any colors, imagery, or tone you have in mind?"
          className={inputClasses}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className={labelClasses} htmlFor="name">
            Your name *
          </label>
          <input id="name" name="name" required maxLength={200} className={inputClasses} />
        </div>
        <div className="flex flex-col gap-2">
          <label className={labelClasses} htmlFor="email">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputClasses}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className={labelClasses} htmlFor="phone">
            Phone (optional)
          </label>
          <input id="phone" name="phone" maxLength={30} className={inputClasses} />
        </div>
        <div className="flex flex-col gap-2">
          <label className={labelClasses} htmlFor="city">
            City *
          </label>
          <input id="city" name="city" required maxLength={200} className={inputClasses} />
        </div>
        <div className="flex flex-col gap-2">
          <label className={labelClasses} htmlFor="language">
            Poster language *
          </label>
          <select id="language" name="language" required defaultValue="English" className={inputClasses}>
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className={labelClasses} htmlFor="urgency">
            When do you need it?
          </label>
          <select id="urgency" name="urgency" defaultValue={URGENCY[0]} className={inputClasses}>
            {URGENCY.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClasses} htmlFor="referenceLink">
          Reference image link (optional)
        </label>
        <input
          id="referenceLink"
          name="referenceLink"
          placeholder="Google Drive / Photos link to a sketch or reference"
          maxLength={500}
          className={inputClasses}
        />
      </div>

      {error ? (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 rounded-full bg-black px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0342c] disabled:opacity-50"
      >
        {status === "submitting" ? "Sending…" : "Submit idea"}
      </button>

      <p className="text-xs text-zinc-500">
        By submitting, you confirm this idea is for peaceful, lawful protest
        and doesn&apos;t promote hate or violence.
      </p>
    </form>
  );
}
