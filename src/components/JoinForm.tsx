"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-md border-2 border-black bg-white px-3 py-2 text-sm outline-none focus:border-[#e0342c]";
const labelClasses = "text-sm font-semibold text-black";

export default function JoinForm() {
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
      const res = await fetch("/api/join", {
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
        <h2 className="font-display text-2xl">Thank you!</h2>
        <p className="mt-3 text-zinc-700">
          We&apos;ve received your application and sent you a confirmation
          email. Someone from the team will review your portfolio and follow
          up soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-lg border-2 border-black bg-white p-6 shadow-[4px_4px_0_0_#000] sm:p-8"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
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
          <input id="email" name="email" type="email" required className={inputClasses} />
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
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClasses} htmlFor="portfolioLink">
          Portfolio or Instagram link *
        </label>
        <input
          id="portfolioLink"
          name="portfolioLink"
          required
          placeholder="https://..."
          maxLength={500}
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClasses} htmlFor="tools">
          What do you design with? *
        </label>
        <input
          id="tools"
          name="tools"
          required
          placeholder="e.g. Figma, Photoshop, Canva, Procreate"
          maxLength={300}
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClasses} htmlFor="availability">
          How much time can you offer? (optional)
        </label>
        <input
          id="availability"
          name="availability"
          placeholder="e.g. 1-2 posters a week"
          maxLength={300}
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className={labelClasses} htmlFor="note">
          Anything else you&apos;d like us to know? (optional)
        </label>
        <textarea id="note" name="note" rows={3} maxLength={2000} className={inputClasses} />
      </div>

      {error ? (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 rounded-full bg-black px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0342c] disabled:opacity-50"
      >
        {status === "submitting" ? "Sending…" : "Apply to join"}
      </button>
    </form>
  );
}
