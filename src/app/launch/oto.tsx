"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type RefObject,
} from "react";

import { mark, oto } from "./config";
import { submitAccess } from "./signup";

import "./oto.css";

const INNER = mark.r - mark.stroke / 2;

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function shortest(from: number, to: number) {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

function Photo({
  src,
  alt,
  className,
  style,
}: {
  src: string;
  alt: string;
  className: string;
  style?: CSSProperties;
}) {
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src={src} alt={alt} style={style} />
  );
}

function Wordmark({
  svgRef,
  sheen1Ref,
  sheen2Ref,
  steelId,
}: {
  svgRef: RefObject<SVGSVGElement | null>;
  sheen1Ref: RefObject<SVGGElement | null>;
  sheen2Ref: RefObject<SVGGElement | null>;
  steelId: string;
}) {
  const g1 = `${steelId}-a`;
  const g2 = `${steelId}-b`;

  return (
    <svg
      ref={svgRef}
      className="oto-mark-svg"
      viewBox={`0 0 ${mark.width} ${mark.height}`}
      fill="none"
      role="img"
      aria-label={oto.title}
      shapeRendering="geometricPrecision"
    >
      <title>{oto.title}</title>
      <defs>
        <linearGradient
          id={g1}
          gradientUnits="userSpaceOnUse"
          x1={mark.o1.x - mark.r}
          y1={mark.o1.y}
          x2={mark.o1.x + mark.r}
          y2={mark.o1.y}
        >
          <stop offset="0" stopColor="#8C8A85" stopOpacity="0" />
          <stop offset="0.42" stopColor="#C9C6C0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="0.58" stopColor="#D8D5CF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8C8A85" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={g2}
          gradientUnits="userSpaceOnUse"
          x1={mark.o2.x - mark.r}
          y1={mark.o2.y}
          x2={mark.o2.x + mark.r}
          y2={mark.o2.y}
        >
          <stop offset="0" stopColor="#8C8A85" stopOpacity="0" />
          <stop offset="0.42" stopColor="#C9C6C0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="0.58" stopColor="#D8D5CF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8C8A85" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle
        className="oto-ring"
        cx={mark.o1.x}
        cy={mark.o1.y}
        r={mark.r}
        stroke="currentColor"
        strokeWidth={mark.stroke}
        pathLength={1}
      />
      <circle
        className="oto-ring"
        cx={mark.o2.x}
        cy={mark.o2.y}
        r={mark.r}
        stroke="currentColor"
        strokeWidth={mark.stroke}
        pathLength={1}
      />
      <line
        className="oto-tee"
        x1={mark.tBar.x1}
        y1={mark.tBar.y1}
        x2={mark.tBar.x2}
        y2={mark.tBar.y2}
        stroke="currentColor"
        strokeWidth={mark.stroke}
        pathLength={1}
      />
      <line
        className="oto-tee"
        x1={mark.tStem.x1}
        y1={mark.tStem.y1}
        x2={mark.tStem.x2}
        y2={mark.tStem.y2}
        stroke="currentColor"
        strokeWidth={mark.stroke}
        pathLength={1}
      />
      <g
        ref={sheen1Ref}
        className="oto-sheen"
        transform={`rotate(0 ${mark.o1.x} ${mark.o1.y})`}
      >
        <circle
          cx={mark.o1.x}
          cy={mark.o1.y}
          r={mark.r}
          stroke={`url(#${g1})`}
          strokeWidth={mark.stroke}
          pathLength={1}
          strokeDasharray="0.2 0.8"
          strokeDashoffset="-0.1"
        />
      </g>
      <g
        ref={sheen2Ref}
        className="oto-sheen"
        transform={`rotate(0 ${mark.o2.x} ${mark.o2.y})`}
      >
        <circle
          cx={mark.o2.x}
          cy={mark.o2.y}
          r={mark.r}
          stroke={`url(#${g2})`}
          strokeWidth={mark.stroke}
          pathLength={1}
          strokeDasharray="0.2 0.8"
          strokeDashoffset="-0.1"
        />
      </g>
    </svg>
  );
}

function AccessInk({ done }: { done: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ellipseRef = useRef<SVGEllipseElement>(null);
  const checkRef = useRef<SVGPathElement>(null);
  const [box, setBox] = useState(320);

  useLayoutEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const sync = () => setBox(Math.max(160, node.getBoundingClientRect().width));
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-drawn");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) node.classList.add("is-drawn");
        else if (!done) node.classList.remove("is-drawn");
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [done]);

  useEffect(() => {
    const ellipse = ellipseRef.current;
    const check = checkRef.current;
    if (!ellipse || !check) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cx = box / 2;
    const cy = box / 2;
    const restRx = box / 2;
    const restRy = 0.55;
    const endR = 22;

    ellipse.setAttribute("cx", String(cx));
    ellipse.setAttribute("cy", String(cy));

    if (!done) {
      ellipse.setAttribute("rx", String(restRx));
      ellipse.setAttribute("ry", String(restRy));
      check.style.opacity = "0";
      check.style.strokeDashoffset = "1";
      return;
    }

    if (reduce) {
      ellipse.setAttribute("rx", String(endR));
      ellipse.setAttribute("ry", String(endR));
      check.style.opacity = "1";
      check.style.strokeDashoffset = "0";
      return;
    }

    const start = performance.now();
    const duration = 1100;
    let frame = 0;

    const tick = (now: number) => {
      const t = clamp((now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      ellipse.setAttribute("rx", String(restRx + (endR - restRx) * eased));
      ellipse.setAttribute("ry", String(restRy + (endR - restRy) * eased));
      if (t > 0.62) {
        const ct = clamp((t - 0.62) / 0.38);
        check.style.opacity = "1";
        check.style.strokeDashoffset = String(1 - ct);
      }
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [box, done]);

  const cx = box / 2;
  const cy = box / 2;
  const checkPath = `M ${cx - 7} ${cy} L ${cx - 2} ${cy + 6} L ${cx + 9} ${cy - 7}`;

  return (
    <div
      ref={wrapRef}
      className={`oto-ink${done ? " is-ok" : ""}`}
      aria-hidden="true"
    >
      <span className="oto-rule" />
      <svg
        className="oto-ink-svg"
        viewBox={`0 0 ${box} ${box}`}
        width={box}
        height={box}
        fill="none"
      >
        <ellipse
          ref={ellipseRef}
          className="oto-ink-line"
          cx={cx}
          cy={cy}
          rx={box / 2}
          ry={0.55}
          pathLength={1}
        />
        <path
          ref={checkRef}
          className="oto-ink-check"
          d={checkPath}
          pathLength={1}
        />
      </svg>
    </div>
  );
}

export function Oto() {
  const steelId = useId().replace(/:/g, "");
  const emailId = useId();
  const errorId = useId();
  const trackRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const sheen1Ref = useRef<SVGGElement>(null);
  const sheen2Ref = useRef<SVGGElement>(null);
  const holeRef = useRef<HTMLDivElement>(null);
  const openRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const signupRef = useRef<HTMLElement>(null);

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const pin = pinRef.current;
    const svg = svgRef.current;
    const sheen1 = sheen1Ref.current;
    const sheen2 = sheen2Ref.current;
    const hole = holeRef.current;
    const opening = openRef.current;
    const statement = statementRef.current;
    if (!track || !pin || !svg) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      track.classList.add("is-static");
      svg.classList.add("is-fit", "is-live");
      opening?.classList.add("is-in");
      statement?.classList.add("is-in");
      statement
        ?.querySelectorAll<HTMLElement>(".oto-said")
        .forEach((node) => node.classList.add("is-in"));
      return;
    }

    const pointer = { x: 0, y: 0, on: false };
    const sheen = { a1: -18, a2: 24, t1: -18, t2: 24 };
    let idle = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let frame = 0;
    let running = true;
    const born = performance.now();

    const mix = (
      a: { x: number; y: number; w: number; h: number },
      b: { x: number; y: number; w: number; h: number },
      t: number,
    ) => ({
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      w: a.w + (b.w - a.w) * t,
      h: a.h + (b.h - a.h) * t,
    });

    const restCamera = (pw: number, ph: number) => {
      const desired = Math.min(pw * 0.78, 34 * 16, ph * 0.42);
      const scale = Math.max(desired, 1) / mark.width;
      const w = pw / scale;
      const h = ph / scale;
      return {
        x: mark.width / 2 - w / 2,
        y: mark.height / 2 - h / 2,
        w,
        h,
      };
    };

    const applyCamera = (p: number, now: number) => {
      const pw = pin.clientWidth;
      const ph = pin.clientHeight;
      if (pw < 8 || ph < 8) return null;
      const rest = restCamera(pw, ph);
      const minSide = Math.min(pw, ph);
      const fillH = (2 * mark.r * ph) / (minSide * 0.9);
      const fillW = fillH * (pw / ph);
      const diag = Math.hypot(pw, ph);
      const holeH = (2 * INNER * ph) / (diag * 1.18);
      const holeW = holeH * (pw / ph);
      const fill = {
        x: mark.o1.x - fillW / 2,
        y: mark.o1.y - fillH / 2,
        w: fillW,
        h: fillH,
      };
      const through = {
        x: mark.o1.x - holeW / 2,
        y: mark.o1.y - holeH / 2,
        w: holeW,
        h: holeH,
      };

      const z = clamp((p - 0.04) / 0.58);
      const e = z ** 1.35;
      const cam =
        e < 0.78 ? mix(rest, fill, e / 0.78) : mix(fill, through, (e - 0.78) / 0.22);

      svg.setAttribute(
        "viewBox",
        `${cam.x.toFixed(3)} ${cam.y.toFixed(3)} ${cam.w.toFixed(3)} ${cam.h.toFixed(3)}`,
      );

      const ox1 = ((mark.o1.x - cam.x) / cam.w) * pw;
      const oy1 = ((mark.o1.y - cam.y) / cam.h) * ph;
      const ox2 = ((mark.o2.x - cam.x) / cam.w) * pw;
      const oy2 = ((mark.o2.y - cam.y) / cam.h) * ph;
      const or = (INNER / cam.w) * pw;
      if (hole) {
        hole.style.clipPath = `circle(${or.toFixed(1)}px at ${ox1.toFixed(1)}px ${oy1.toFixed(1)}px)`;
        hole.style.opacity = String(1 - clamp((p - 0.62) / 0.08));
      }
      const ringFade = 1 - clamp((p - 0.74) / 0.08);
      svg.style.opacity = String(ringFade);
      const sheenFade = String(1 - clamp((p - 0.28) / 0.18));
      if (sheen1) sheen1.style.opacity = sheenFade;
      if (sheen2) sheen2.style.opacity = sheenFade;

      const intro = clamp((now - born - 1450) / 550);
      const leave = clamp(1 - p / 0.1);
      if (opening) {
        const next = intro * leave;
        opening.style.opacity = String(next);
        opening.style.pointerEvents = next < 0.08 ? "none" : "";
        opening.style.visibility = next < 0.02 ? "hidden" : "";
      }
      if (statement) {
        statement.style.opacity = String(clamp((p - 0.66) / 0.05));
      }
      const starts = [0.68, 0.8, 0.9];
      statement
        ?.querySelectorAll<HTMLElement>(".oto-said")
        .forEach((node, i) => {
          node.style.opacity = String(clamp((p - starts[i]) / 0.05));
        });

      return { ox1, oy1, ox2, oy2 };
    };

    const progress = () => {
      const rect = track.getBoundingClientRect();
      const total = track.offsetHeight - window.innerHeight;
      if (total <= 0) return 0;
      return clamp(-rect.top / total);
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const mapped = applyCamera(progress(), now);
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;

      if (pointer.on && mapped) {
        idle = 0;
        sheen.t1 =
          (Math.atan2(pointer.y - mapped.oy1, pointer.x - mapped.ox1) * 180) /
          Math.PI;
        sheen.t2 =
          (Math.atan2(pointer.y - mapped.oy2, pointer.x - mapped.ox2) * 180) /
          Math.PI;
      } else {
        idle += dt;
        if (idle > 1.1) {
          sheen.t1 += dt * 10;
          sheen.t2 += dt * 10;
        }
      }

      if (Math.abs(dy) > 0.2) {
        sheen.t1 += dy * 0.12;
        sheen.t2 += dy * 0.12;
      }

      const k = 1 - Math.exp(-dt * 2.15);
      sheen.a1 += shortest(sheen.a1, sheen.t1) * k;
      sheen.a2 += shortest(sheen.a2, sheen.t2) * k;
      sheen1?.setAttribute(
        "transform",
        `rotate(${sheen.a1.toFixed(2)} ${mark.o1.x} ${mark.o1.y})`,
      );
      sheen2?.setAttribute(
        "transform",
        `rotate(${sheen.a2.toFixed(2)} ${mark.o2.x} ${mark.o2.y})`,
      );

      frame = requestAnimationFrame(tick);
    };

    const onPointer = (x: number, y: number) => {
      const rect = pin.getBoundingClientRect();
      pointer.x = x - rect.left;
      pointer.y = y - rect.top;
      pointer.on = true;
    };

    const onMove = (event: PointerEvent) => onPointer(event.clientX, event.clientY);
    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) onPointer(touch.clientX, touch.clientY);
    };
    const onLeave = () => {
      pointer.on = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    window.addEventListener("blur", onLeave);
    applyCamera(0, born);
    svg.classList.add("is-live");

    const sealStrokes = () => {
      svg.querySelectorAll(".oto-ring, .oto-tee").forEach((node) => {
        node.setAttribute("stroke-dasharray", "none");
        node.setAttribute("stroke-dashoffset", "0");
        (node as SVGElement).style.strokeDasharray = "none";
        (node as SVGElement).style.strokeDashoffset = "0";
      });
      [sheen1, sheen2].forEach((node) => {
        if (!node) return;
        node.style.animation = "none";
      });
    };
    svg.querySelectorAll(".oto-ring, .oto-tee").forEach((node) => {
      node.addEventListener("animationend", sealStrokes, { once: true });
    });
    const sealTimer = window.setTimeout(sealStrokes, 1700);
    frame = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.clearTimeout(sealTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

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
      <section ref={trackRef} className="oto-hero" aria-label={oto.title}>
        <div ref={pinRef} className="oto-hero-pin">
          <div ref={holeRef} className="oto-hole">
            <Photo
              className="oto-photo"
              src={oto.photos.hero.src}
              alt={oto.photos.hero.alt}
            />
          </div>
          <Photo
            className="oto-photo oto-photo-detail"
            src={oto.photos.detail.src}
            alt={oto.photos.detail.alt}
          />
          <h1 className="oto-mark">
            <Wordmark
              svgRef={svgRef}
              sheen1Ref={sheen1Ref}
              sheen2Ref={sheen2Ref}
              steelId={steelId}
            />
          </h1>
          <div ref={openRef} className="oto-open">
            <p className="oto-line">{oto.opening}</p>
            <a className="oto-go" href="#access">
              {oto.request}
            </a>
          </div>
          <div ref={statementRef} className="oto-statement">
            {oto.lines.map((line) => (
              <p key={line} className="oto-said">
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section ref={signupRef} className="oto-screen oto-end" id="access">
        <Photo
          className="oto-photo"
          src={oto.photos.desk.src}
          alt={oto.photos.desk.alt}
        />
        <div className={`oto-copy${done ? " is-done" : ""}`}>
          {done ? (
            <p className="oto-thanks" role="status">
              {oto.thanks}
            </p>
          ) : (
            <>
              <h2 className="oto-head">{oto.signupTitle}</h2>
              <p className="oto-line">{oto.signupText}</p>
            </>
          )}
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
              tabIndex={done ? -1 : undefined}
              aria-hidden={done}
            />
            <AccessInk done={done} />
            <div className="oto-actions">
              <p className="oto-note">{oto.testMode}</p>
              <button
                className="oto-submit"
                type="submit"
                disabled={busy || done}
                tabIndex={done ? -1 : undefined}
              >
                {oto.request}
              </button>
            </div>
            {error ? (
              <p className="oto-error" id={errorId} role="alert">
                {error}
              </p>
            ) : null}
          </form>
        </div>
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
