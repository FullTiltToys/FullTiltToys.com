"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { oto } from "./config";
import { submitAccess } from "./signup";

import "./oto.css";

function Photo({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="oto-photo" src={src} alt={alt} />
  );
}

function Fade({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-in");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) node.classList.add("is-in");
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`oto-fade ${className}`.trim()}>
      {children}
    </div>
  );
}

export function Oto() {
  const emailId = useId();
  const errorId = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = await submitAccess({ email });
    setBusy(false);
    if (!result.ok) {
      setError(oto.invalidEmail);
      return;
    }
    setDone(true);
  }

  return (
    <main className="oto">
      <section className="oto-screen" aria-label={oto.title}>
        <Photo src={oto.photos.hero.src} alt={oto.photos.hero.alt} />
        <Fade className="oto-copy">
          <h1 className="oto-mark">{oto.title}</h1>
          <p className="oto-line">{oto.opening}</p>
          <a className="oto-go" href="#access">
            {oto.request}
          </a>
        </Fade>
      </section>

      <section className="oto-screen">
        <Photo src={oto.photos.detail.src} alt={oto.photos.detail.alt} />
        <Fade className="oto-copy">
          <p className="oto-statement">{oto.statement}</p>
        </Fade>
      </section>

      <section className="oto-screen oto-end" id="access">
        <Photo src={oto.photos.desk.src} alt={oto.photos.desk.alt} />
        <Fade className="oto-copy">
          {done ? (
            <p className="oto-thanks" role="status">
              {oto.thanks}
            </p>
          ) : (
            <>
              <h2 className="oto-head">{oto.signupTitle}</h2>
              <p className="oto-line">{oto.signupText}</p>
              <form className="oto-form" onSubmit={onSubmit} noValidate>
                <label className="oto-visually-hidden" htmlFor={emailId}>
                  {oto.emailLabel}
                </label>
                <input
                  id={emailId}
                  className="oto-field"
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? errorId : undefined}
                  required
                />
                <div className="oto-actions">
                  <p className="oto-note">{oto.testMode}</p>
                  <button className="oto-submit" type="submit" disabled={busy}>
                    {oto.request}
                  </button>
                </div>
                {error ? (
                  <p className="oto-error" id={errorId} role="alert">
                    {error}
                  </p>
                ) : null}
              </form>
            </>
          )}
        </Fade>
        <footer className="oto-foot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="oto-logo" src={oto.logo.src} alt={oto.logo.alt} />
          <a className="oto-mail" href={`mailto:${oto.footerEmail}`}>
            {oto.footerEmail}
          </a>
        </footer>
      </section>
    </main>
  );
}
