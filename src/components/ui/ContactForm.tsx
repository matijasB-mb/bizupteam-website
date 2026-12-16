"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { contactEndpoint } from "@/lib/endpoint";
import { contact, paketi } from "@/lib/site";
import { path, type Lang } from "@/lib/i18n";

type Field = "ime" | "tvrtka" | "email" | "telefon" | "usluga" | "poruka";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

const copy = {
  hr: {
    name: "Ime i prezime",
    company: "Tvrtka",
    email: "E-mail",
    phone: "Telefon",
    service: "Vrsta usluge",
    choose: "Odaberite…",
    other: "Ostalo",
    message: "Poruka",
    placeholder: "Čime se bavite i što tražite?",
    rental: "Najam printera",
    packageMessage: (name: string) => `Zanima me paket najma ${name}.`,
    submit: "Pošaljite upit",
    sending: "Šaljem…",
    note: "Podatke koristimo isključivo za odgovor na vaš upit.",
    privacy: "Izjava o privatnosti",
    honeypot: "Ne ispunjavajte ovo polje",
    sentLabel: "Upit zaprimljen",
    sentTitle: "Hvala. Javljamo vam se u najkraćem mogućem roku.",
    sentUrgent: "Ako je hitno, nazovite nas na",
    errName: "Unesite ime i prezime.",
    errEmail: "Unesite ispravnu e-mail adresu.",
    errMessage: "Napišite nam nekoliko rečenica o upitu.",
    errCheck: "Provjerite unesene podatke i pokušajte ponovno.",
    errLimit: "Previše pokušaja. Pokušajte ponovno za nekoliko minuta.",
    errNetwork: (mail: string) => `Slanje nije uspjelo. Provjerite vezu ili nam pišite na ${mail}.`,
    errServer: (mail: string) => `Slanje trenutno nije uspjelo. Pokušajte ponovno ili nam pišite na ${mail}.`,
    errOff: (mail: string, phone: string) =>
      `Slanje obrasca još nije aktivirano. Javite nam se izravno na ${mail} ili ${phone}.`,
  },
  en: {
    name: "Full name",
    company: "Company",
    email: "E-mail",
    phone: "Phone",
    service: "Type of service",
    choose: "Choose…",
    other: "Other",
    message: "Message",
    placeholder: "What does your company do and what are you looking for?",
    rental: "Printer rental",
    packageMessage: (name: string) => `I am interested in the ${name} rental package.`,
    submit: "Send enquiry",
    sending: "Sending…",
    note: "We use your details only to reply to your enquiry.",
    privacy: "Privacy policy",
    honeypot: "Do not fill in this field",
    sentLabel: "Enquiry received",
    sentTitle: "Thank you. We will get back to you as soon as possible.",
    sentUrgent: "If it is urgent, call us on",
    errName: "Please enter your full name.",
    errEmail: "Please enter a valid e-mail address.",
    errMessage: "Please write a few sentences about your enquiry.",
    errCheck: "Please check the details you entered and try again.",
    errLimit: "Too many attempts. Please try again in a few minutes.",
    errNetwork: (mail: string) => `Sending failed. Check your connection or write to us at ${mail}.`,
    errServer: (mail: string) => `Sending failed just now. Please try again or write to us at ${mail}.`,
    errOff: (mail: string, phone: string) =>
      `The form is not active yet. Please contact us directly at ${mail} or ${phone}.`,
  },
};

/** Mirrors the server's rules so people see problems before a round trip. */
function validate(v: Record<Field, string>, lang: Lang): Errors {
  const T = copy[lang];
  const errors: Errors = {};
  if (v.ime.trim().length < 2) errors.ime = T.errName;
  if (!EMAIL.test(v.email.trim())) errors.email = T.errEmail;
  if (v.poruka.trim().length < 10) errors.poruka = T.errMessage;
  return errors;
}

const fieldBase =
  "w-full border-0 border-b border-white/20 bg-transparent px-0 pb-3 pt-2 " +
  "text-white placeholder:text-white/50 " +
  "transition-colors duration-300 focus:border-[var(--red-on-dark)] focus:outline-none focus:ring-0";

/**
 * The one contact form on the site.
 *
 * Shared by the homepage section and the contact page so there is a single
 * place where validation, the honeypot and the API contract live. `withService`
 * adds the service picker the dedicated page needs; the homepage omits it and
 * is otherwise byte-for-byte the form it always was.
 */
export default function ContactForm({
  lang,
  withService = false,
  defaultService,
  serviceOptions = [],
}: {
  lang: Lang;
  withService?: boolean;
  defaultService?: string;
  /** Nazivi usluga za izbornik; dolaze s poslužitelja da podaci o uređajima ne idu u preglednik. */
  serviceOptions?: readonly string[];
}) {
  const T = copy[lang];
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const prefill = useRef("");

  /* Paket odabran u cjeniku: s iste stranice stiže klikom (`data-paket`), s
     druge u adresi (`?paket=mid`). Ono što je posjetitelj sam napisao nikad se
     ne prepisuje. */
  useEffect(() => {
    const apply = (id: string | null | undefined) => {
      const paket = paketi.find((p) => p.id === id);
      const form = formRef.current;
      if (!paket || !form) return;

      const message = form.elements.namedItem("poruka") as HTMLTextAreaElement;
      if (!message.value.trim() || message.value === prefill.current) {
        prefill.current = T.packageMessage(paket.name);
        message.value = prefill.current;
      }
      const service = form.elements.namedItem("usluga");
      if (service instanceof HTMLSelectElement && !service.value) service.value = T.rental;
    };

    apply(new URLSearchParams(window.location.search).get("paket"));

    const onClick = (event: MouseEvent) => {
      apply((event.target as Element | null)?.closest?.("[data-paket]")?.getAttribute("data-paket"));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [T]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = new FormData(form);

    const values = {
      ime: String(raw.get("ime") ?? ""),
      tvrtka: String(raw.get("tvrtka") ?? ""),
      email: String(raw.get("email") ?? ""),
      telefon: String(raw.get("telefon") ?? ""),
      usluga: String(raw.get("usluga") ?? ""),
      poruka: String(raw.get("poruka") ?? ""),
    };

    const found = validate(values, lang);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setStatus("idle");
      setNotice("");
      form.querySelector<HTMLElement>(`[aria-invalid="true"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    setNotice("");

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, jezik: lang, website: String(raw.get("website") ?? "") }),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result.ok) {
        form.reset();
        setStatus("sent");
        return;
      }

      /* Poruke se uvijek slažu ovdje, na jeziku posjetitelja: poslužitelj zna
         samo koje je polje neispravno, a ne kojim jezikom to treba reći. */
      if (result.errors) {
        const fieldText: Errors = { ime: T.errName, email: T.errEmail, poruka: T.errMessage };
        setErrors(
          Object.fromEntries(
            Object.keys(result.errors).map((k) => [k, fieldText[k as Field] ?? T.errCheck]),
          ) as Errors,
        );
      }
      setStatus("failed");
      setNotice(
        response.status === 429
          ? T.errLimit
          : result.unconfigured
            ? T.errOff(contact.email, contact.phone)
            : response.status >= 500
              ? T.errServer(contact.email)
              : T.errCheck,
      );
    } catch {
      setStatus("failed");
      setNotice(T.errNetwork(contact.email));
    }
  }

  const busy = status === "sending";

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex h-full min-h-[22rem] flex-col justify-center border-l-2 border-[var(--red-on-dark)] pl-8"
      >
        <p className="t-label text-[var(--red-on-dark)]">{T.sentLabel}</p>
        <p className="t-h3 mt-5 max-w-[24ch] text-white">{T.sentTitle}</p>
        <p className="mt-4 max-w-[38ch] text-white/50">
          {T.sentUrgent}{" "}
          <a
            href={contact.phoneHref}
            className="tabular-nums text-white underline underline-offset-4 hover:text-[var(--red-on-dark)]"
          >
            {contact.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      {/* Honeypot — off-screen, never announced, never tabbable */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-website`}>{T.honeypot}</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <TextField uid={uid} name="ime" label={T.name} autoComplete="name" required error={errors.ime} disabled={busy} />
        <TextField uid={uid} name="tvrtka" label={T.company} autoComplete="organization" disabled={busy} />
        <TextField uid={uid} name="email" label={T.email} type="email" inputMode="email" autoComplete="email" required error={errors.email} disabled={busy} />
        <TextField uid={uid} name="telefon" label={T.phone} type="tel" inputMode="tel" autoComplete="tel" disabled={busy} />
      </div>

      {withService && (
        <div>
          <label htmlFor={`${uid}-usluga`} className="t-label block text-white/55">
            {T.service}
          </label>
          <select
            id={`${uid}-usluga`}
            name="usluga"
            defaultValue={defaultService ?? ""}
            disabled={busy}
            className={`${fieldBase} mt-3 appearance-none bg-[right_0.25rem_center] bg-no-repeat pr-8 [&>option]:bg-[var(--ink)] [&>option]:text-white`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7' fill='none'%3E%3Cpath d='M1 1.5 5 5.5 9 1.5' stroke='rgba(255,255,255,0.5)' stroke-width='1.3'/%3E%3C/svg%3E\")",
              backgroundSize: "10px 7px",
            }}
          >
            <option value="">{T.choose}</option>
            {serviceOptions.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
            <option value="Ostalo">{T.other}</option>
          </select>
        </div>
      )}

      <div>
        <label htmlFor={`${uid}-poruka`} className="t-label block text-white/55">
          {T.message} <span className="text-[var(--red-on-dark)]">*</span>
        </label>
        <textarea
          id={`${uid}-poruka`}
          name="poruka"
          rows={4}
          required
          disabled={busy}
          aria-invalid={Boolean(errors.poruka)}
          aria-describedby={errors.poruka ? `${uid}-poruka-err` : undefined}
          placeholder={T.placeholder}
          className={`${fieldBase} mt-3 resize-y ${errors.poruka ? "border-[var(--red-on-dark)]" : ""}`}
        />
        {errors.poruka && (
          <p id={`${uid}-poruka-err`} className="mt-2 text-sm text-[var(--red-on-dark)]">
            {errors.poruka}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="solid" tone="paper" disabled={busy}>
          {busy ? T.sending : T.submit}
        </Button>
        <p className="max-w-[34ch] text-xs leading-relaxed text-white/55">
          {T.note}{" "}
          <Link
            href={path("privacy", lang)}
            className="underline underline-offset-2 transition-colors duration-300 hover:text-white"
          >
            {T.privacy}
          </Link>
        </p>
      </div>

      <p
        role="alert"
        aria-live="polite"
        className={`text-sm ${status === "failed" ? "text-[var(--red-on-dark)]" : "sr-only"}`}
      >
        {notice}
      </p>
    </form>
  );
}

function TextField({
  uid, name, label, error, required, ...rest
}: {
  uid: string;
  name: Field;
  label: string;
  error?: string;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `${uid}-${name}`;
  return (
    <div>
      <label htmlFor={id} className="t-label block text-white/55">
        {label} {required && <span className="text-[var(--red-on-dark)]">*</span>}
      </label>
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`${fieldBase} mt-3 ${error ? "border-[var(--red-on-dark)]" : ""}`}
        {...rest}
      />
      {error && (
        <p id={`${id}-err`} className="mt-2 text-sm text-[var(--red-on-dark)]">{error}</p>
      )}
    </div>
  );
}
