"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { translate, type Language } from "@/app/languages";

gsap.registerPlugin(ScrollTrigger);

type Key = "l0" | "l1" | "l2" | "l3" | "l4";
const KEYS: Key[] = ["l0", "l1", "l2", "l3", "l4"];

function copyFor(language: Language) {
  const t = translate.bind(null, language);
  return {
    eyebrow: t("What we do · Glo studio", "Ce qu’on fait · Studio Glo", "Ny asa ataonay · Studio Glo"),
    tagline: t(
      "Studio for AI, automation and digital craft.",
      "Studio expert en IA, automatisation et création numérique.",
      "Studio manam-pahaizana amin’ny AI, fanaovana asa ho mandeha ho azy sy famoronana nomerika.",
    ),
    services: [
      {
        k: "l0" as Key, small: "01",
        label: t("AI training", "Formation IA", "Fiofanana AI"),
        title: t("AI & digital training", "Formation IA & numérique", "Fiofanana AI sy nomerika"),
        desc: t(
          "We train your teams on generative AI, agents and automation, starting from their actual day-to-day work.",
          "On forme vos équipes à l’IA générative, aux agents et à l’automatisation, à partir de leurs cas d’usage réels.",
          "Mampiofana ny ekipanareo amin’ny AI, agent sy fanaovana asa ho mandeha ho azy izahay, miainga amin’ny asa ataony isan’andro.",
        ),
      },
      {
        k: "l1" as Key, small: "02",
        label: t("AI agents", "Agents IA", "Agent AI"),
        title: t("Custom AI agents", "Agents IA sur mesure", "Agent AI amboarina"),
        desc: t(
          "We build assistants that search your documents, answer common questions and prepare actions for your team to review.",
          "On construit des assistants capables de chercher dans vos docs, répondre et préparer des actions à valider.",
          "Manamboatra mpanampy mikaroka ao amin’ny antontan-taratasinareo sy manomana asa hohamarinina izahay.",
        ),
      },
      {
        k: "l2" as Key, small: "03",
        label: t("Automation", "Automatisation", "Fanamandehanana ho azy"),
        title: t("Workflow automation", "Automatisation de process", "Fanamandehanana ny asa"),
        desc: t(
          "We connect the tools you already use and remove the double entry, manual routing and copy-paste reports.",
          "On branche vos outils existants et on supprime la ressaisie, le routage manuel et les rapports à recopier.",
          "Mampifandray ny fitaovana ampiasainareo izahay ary manafoana ny fanoratana indroa, ny fizarana an-tanana sy ny tatitra arika.",
        ),
      },
      {
        k: "l3" as Key, small: "04",
        label: t("Animation", "Animation", "Sarimiaina"),
        title: t("Digital animation", "Animation numérique", "Sarimiaina nomerika"),
        desc: t(
          "Motion design and animated visuals for sites, presentations and campaigns, AI-assisted where it actually helps.",
          "Motion design et visuels animés pour sites, présentations et campagnes, avec l’appui de l’IA quand c’est utile.",
          "Motion design sy sary mihetsika ho an’ny tranonkala, famelabelarana sy fanentanana, ampian’ny AI rehefa ilaina.",
        ),
      },
      {
        k: "l4" as Key, small: "05",
        label: t("Web dev", "Création web", "Fanamboarana tranonkala"),
        title: t("Web development", "Création web", "Fanamboarana tranonkala"),
        desc: t(
          "Sites, web apps and back-offices built to be maintained and evolved by your team over time.",
          "Sites, apps web et back-offices pensés pour que votre équipe puisse les faire évoluer dans la durée.",
          "Tranonkala, rindranasa an-tranonkala sy fitaovana fitantanana azon’ny ekipanareo ampivoarina arakaraka ny fotoana.",
        ),
      },
    ],
    cta: t("See every service", "Voir tous nos services", "Jereo ny tolotray rehetra"),
  };
}

export default function ServicesFlow({ language, exploreHref }: { language: Language; exploreHref: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const seaRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyInRef = useRef<HTMLDivElement>(null);
  const copyGoRef = useRef<HTMLAnchorElement>(null);

  const copy = copyFor(language);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let disposed = false;
    const disposers: Array<() => void> = [];

    const run = () => {
      if (disposed) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

      // ---- Lenis smooth scroll (shared or create) ----
      type LenisInstance = InstanceType<typeof Lenis>;
      const w = window as unknown as { __gloLenis?: LenisInstance };
      let lenis: LenisInstance | null = w.__gloLenis ?? null;
      let ownsLenis = false;
      if (!lenis && !reduce) {
        lenis = new Lenis({ duration: 1.25, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        w.__gloLenis = lenis;
        ownsLenis = true;
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t: number) => lenis!.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      }

      // ---- WebGL liquid wave ----
      const canvas = seaRef.current!;
      const fallbackEl = fallbackRef.current;
      const sea = buildSea(canvas, reduce);
      if (!sea && fallbackEl) fallbackEl.style.display = "block";

      // ---- Ring geometry (5 points) ----
      const stage = stageRef.current!;
      const svg = stage.querySelector<SVGSVGElement>(".ring-svg")!;
      const arcs = KEYS.map((k) => svg.querySelector<SVGPathElement>(`.arc-${k}`)!);
      const dots = KEYS.map((k) => svg.querySelector<SVGCircleElement>(`.dot-${k}`)!);
      const hits = [...svg.querySelectorAll<SVGPathElement>(".hit")];
      const labs = KEYS.map((k) => stage.querySelector<HTMLDivElement>(`.lab-${k}`)!);
      const labIn = labs.map((l) => l.firstElementChild as HTMLSpanElement);

      const C = 500, R = 372, D = Math.PI / 180;
      const N = 5;
      const STEP = 360 / N;
      const GAP = 14;
      const HALF = STEP / 2 - GAP / 2;
      const mids = KEYS.map((_, i) => -90 + i * STEP);
      const SPAWN = 150 + HALF;
      const SPIN = 360;

      const pt = (a: number, r: number) => [C + r * Math.cos(a * D), C + r * Math.sin(a * D)] as const;
      const arcD = (a0: number, a1: number, r: number) => {
        if (a1 - a0 < 0.2 || r < 1) return "";
        const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r);
        return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
      };
      const clamp = (v: number) => Math.max(0, Math.min(1, v));
      const ss = (a: number, b: number, v: number) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };

      hits.forEach((h, i) => h.setAttribute("d", arcD(mids[i] - HALF, mids[i] + HALF, R)));

      const narrow = matchMedia("(max-width: 991px)").matches;
      const OFF = narrow ? 48 : 36;
      mids.forEach((a, i) => {
        const [x, y] = pt(a, R + OFF);
        const el = labs[i];
        el.style.left = x / 10 + "%";
        el.style.top = y / 10 + "%";
        const ca = Math.cos(a * D), sa = Math.sin(a * D);
        let tx = "-50%", ty = "-50%";
        if (Math.abs(ca) > 0.5) tx = ca < 0 ? "-100%" : "0";
        if (Math.abs(sa) > 0.5) ty = sa < 0 ? "-100%" : "0";
        el.style.transform = `translate(${tx}, ${ty})`;
        el.style.textAlign = ca < -0.3 ? "right" : ca > 0.3 ? "left" : "center";
      });

      // ---- Service panels ----
      const copyIn = copyInRef.current!;
      const panels = KEYS.map((k) => copyIn.querySelector<HTMLDivElement>(`.service-panel[data-k="${k}"]`)!);
      panels.forEach((p, i) => { p.style.opacity = i === 0 ? "1" : "0"; p.style.visibility = i === 0 ? "visible" : "hidden"; });
      const copyGo = copyGoRef.current;
      if (copyGo) gsap.set(copyGo, { autoAlpha: 1, yPercent: 0 });

      // ---- Story state (wave + ring always on; story drives services + exit) ----
      // T.p=0.68 → wave crest at ~16% from top of pin, rim glow fully inside
      // the canvas (no clipping). Above the crest the canvas is transparent,
      // showing the ice pin background for seamless continuity with #studio.
      const T = { p: 0.68, u: 1, s: 0, x: 0 };
      let currentActive = -1;

      const render = () => {
        if (sea) { sea.p = T.p; sea.lift = Math.min(1, T.p); }
        else if (fallbackEl) fallbackEl.style.clipPath = `inset(${(1 - T.p) * 100}% 0 0 0)`;

        // Ring convoy
        const u = T.u;
        const e = 1 - Math.pow(1 - u, 3);
        const rot = SPIN * (1 - e);
        const rad = R * (0.94 + 0.06 * e + 0.025 * Math.sin(Math.PI * e));
        const active = Math.max(0, Math.min(KEYS.length - 1, Math.floor(T.s)));
        KEYS.forEach((_k, i) => {
          const a0 = mids[i] - HALF + rot;
          const a1 = mids[i] + HALF + rot;
          arcs[i].setAttribute("d", u > 0 ? arcD(a0, a1, rad) : "");
          arcs[i].style.strokeOpacity = String(clamp(u * 10));
          // Dot grows when visited (i <= active && ring assembled)
          const visited = u > 0.9 && i <= active;
          const dotScale = visited ? 1 : 0;
          const [dx, dy] = pt(mids[i], R - 40);
          dots[i].setAttribute("cx", dx.toFixed(2));
          dots[i].setAttribute("cy", dy.toFixed(2));
          dots[i].setAttribute("r", (4.5 * dotScale).toFixed(2));
          // Label slides up when its segment comes alive
          const labOn = clamp(T.s - (i - 0.6));
          labIn[i].style.transform = `translateY(${(115 * (1 - ss(0, 0.7, labOn))).toFixed(2)}%)`;
        });

        // Snap one panel at a time, driven by the active index
        panels.forEach((p, i) => {
          const visible = i === active;
          p.style.opacity = visible ? "1" : "0";
          p.style.visibility = visible ? "visible" : "hidden";
        });

        // Stage exit (shrink + fade)
        stage.style.transform = T.x > 0
          ? `translate(-50%, -50%) scale(${(1 - 0.16 * T.x).toFixed(4)})`
          : "translate(-50%, -50%)";
        stage.style.opacity = T.x > 0 ? (1 - T.x).toFixed(4) : "";

        // Highlight the active label + arc via data-fill
        if (active !== currentActive) {
          currentActive = active;
          stage.setAttribute("data-fill", KEYS[active]);
        }
      };
      render();

      // ---- Hover interactions after reveal ----
      let live = false;
      const setK = (k: Key | null) => {
        if (!k || !live) { stage.removeAttribute("data-k"); return; }
        stage.setAttribute("data-k", k);
      };
      const interactiveEls = stage.querySelectorAll<HTMLElement | SVGElement>("[data-k]");
      interactiveEls.forEach((el) => {
        const k = el.getAttribute("data-k") as Key | null;
        if (!k) return;
        const onEnter = () => setK(k);
        const onLeave = () => { /* parent mouseleave resets */ };
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("focus", onEnter as EventListener);
        disposers.push(() => el.removeEventListener("mouseenter", onEnter));
        disposers.push(() => el.removeEventListener("focus", onEnter as EventListener));
      });
      const onStageLeave = () => { if (!stage.contains(document.activeElement)) setK(null); };
      stage.addEventListener("mouseleave", onStageLeave);
      disposers.push(() => stage.removeEventListener("mouseleave", onStageLeave));
      const setLive = (on: boolean) => {
        if (on === live) return;
        live = on;
        stage.classList.toggle("is-live", on);
        labs.forEach((l) => { l.tabIndex = on ? 0 : -1; });
        if (!on) setK(null);
      };

      // ---- Master scroll timeline ----
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: render,
        scrollTrigger: {
          trigger: rootRef.current!,
          start: "top top",
          end: "bottom bottom",
          scrub: reduce ? true : 1,
          invalidateOnRefresh: true,
          onUpdate: () => { const t = tl.time(); setLive(t > 1 / 7 && t < 6 / 7); },
        },
      });
      // 7 equal phases over 700vh: 1 enter + 5 service dwells + 1 exit.
      // Phase 1 (0 → 1/7): section enters, T.s stays at 0.
      // Phases 2–6 (1/7 → 6/7): T.s advances 0 → 5, one service per 100vh.
      // Phase 7 (6/7 → 1): stage exits.
      tl.to(T, { s: 0, duration: 1 / 7, ease: "none" }, 0)
        .fromTo(T, { s: 0 }, { s: KEYS.length, duration: 5 / 7, ease: "none" }, 1 / 7)
        .to(T, { x: 1, duration: 1 / 7, ease: "power2.in" }, 6 / 7);

      const onRefresh = render;
      ScrollTrigger.addEventListener("refresh", onRefresh);
      disposers.push(() => ScrollTrigger.removeEventListener("refresh", onRefresh));

      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      disposers.push(() => window.removeEventListener("load", onLoad));

      disposers.push(() => {
        tl.scrollTrigger?.kill();
        tl.kill();
        sea?.dispose?.();
        if (ownsLenis && lenis) { lenis.destroy(); delete w.__gloLenis; }
      });
    };
    try { run(); } catch (err) { console.warn("[ServicesFlow] init failed:", err); }

    return () => {
      disposed = true;
      disposers.forEach((fn) => { try { fn(); } catch { /* ignore */ } });
    };
  }, [language]);

  return (
    <div ref={rootRef} className="services-flow" aria-label={copy.eyebrow}>
      <div className="services-flow-pin">
        <div className="services-flow-eyebrow">
          <span>{copy.eyebrow}</span>
          <span className="services-flow-tagline">{copy.tagline}</span>
        </div>
        <canvas ref={seaRef} className="services-flow-sea" aria-hidden="true" />
        <i ref={fallbackRef} className="services-flow-fallback" aria-hidden="true" />
        <div ref={stageRef} className="services-flow-stage" aria-label={copy.eyebrow}>
          <svg viewBox="0 0 1000 1000" aria-hidden="true" className="ring-svg">
            {KEYS.map((k) => <path key={`arc-${k}`} className={`arc arc-${k}`} />)}
            {KEYS.map((k) => <circle key={`dot-${k}`} r={0} className={`dot dot-${k}`} />)}
            {KEYS.map((k) => <path key={`hit-${k}`} data-k={k} className="hit" />)}
          </svg>
          {copy.services.map(({ k, small, label }) => (
            <div key={k} data-k={k} tabIndex={-1} role="button" className={`lab lab-${k}`}>
              <span className="lab-in"><small>{small}</small>{label}</span>
            </div>
          ))}
          <div className="copy">
            <div ref={copyInRef} className="copy-in">
              <div className="service-panels">
                {copy.services.map(({ k, small, title, desc }) => (
                  <div key={k} className="service-panel" data-k={k}>
                    <p className="service-num">{small}</p>
                    <h3 className="service-title">{title}</h3>
                    <p className="service-desc">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="copy-more">
            <a ref={copyGoRef} href={exploreHref} className="copy-go">
              <span>{copy.cta}</span>
              <span className="arr" aria-hidden="true">↗</span>
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

// ---------- WebGL liquid wave ----------
type Sea = { p: number; lift: number; visible: boolean; off: boolean; dispose: () => void };

function buildSea(canvas: HTMLCanvasElement, reduce: boolean): Sea | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return null;
  const vs = "attribute vec2 a;varying vec2 vUv;void main(){vUv=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
  const fs = `
    precision highp float;
    varying vec2 vUv;
    uniform vec2 uRes;
    uniform float uTime, uP, uLift;
    float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
      return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y); }
    float fbm(vec2 p){ float v = 0., a = .5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
      for (int i = 0; i < 4; i++) { v += a * noise(p); p = m * p; a *= .5; } return v; }
    void main(){
      vec2 uv = vUv; vec2 asp = vec2(uRes.x / uRes.y, 1.);
      float t = uTime;
      vec2 p = uv * asp * 1.35;
      vec2 q = vec2(fbm(p + vec2(0., t * .045)), fbm(p + vec2(5.2, 1.3) - t * .038));
      vec2 r = vec2(fbm(p + 2.6 * q + vec2(1.7, 9.2) + t * .05), fbm(p + 2.6 * q + vec2(8.3, 2.8) - t * .042));
      float f = fbm(p + 2.2 * r);
      vec3 navy  = vec3(.08, .22, .82);
      vec3 blue  = vec3(.16, .40, 1.);
      vec3 glass = vec3(.75, .88, 1.);
      vec3 deep  = vec3(.02, .09, .40);
      float g = (1. - uv.y) * .95 + (f - .5) * .62 + (r.y - .5) * .26 - .1 + uLift * .22;
      vec3 col = mix(navy, blue, smoothstep(.05, .95, g));
      col = mix(col, deep, smoothstep(.55, .9, q.x) * .28 * (1. - uLift * .4));
      col += glass * pow(smoothstep(.5, .9, f), 2.) * .26;
      float h = mix(-.35, 1.55, uP);
      float x = uv.x;
      float shape = .028 * sin(x * 2.2 + t * .35)
                  + .016 * sin(x * 4.8 + t * .55)
                  + (noise(vec2(x * 2., t * .22)) - .5) * .022;
      float d = h + shape - .08 - uv.y;
      float inside = smoothstep(0., .018, d);
      float rim = exp(-pow(d / .038, 2.));
      vec3 outc = mix(deep, col, inside);
      outc += glass * rim * .70 + vec3(.85, .94, 1.) * exp(-pow(d / .014, 2.)) * .55;
      float a = max(inside, rim * .75);
      outc += (hash(uv * uRes + fract(t) * 91.) - .5) * .018;
      gl_FragColor = vec4(clamp(outc, 0., 1.) * a, a);
    }`;
  const sh = (type: number, code: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = ["uRes", "uTime", "uP", "uLift"].reduce<Record<string, WebGLUniformLocation | null>>((a, n) => { a[n] = gl.getUniformLocation(prog, n); return a; }, {});
  const S: Sea = {
    p: 0, lift: 0, visible: true, off: false,
    dispose: () => {
      cancelled = true;
      window.removeEventListener("resize", resize);
      io?.disconnect();
    },
  };
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const r = canvas.getBoundingClientRect();
    const W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr));
    if (W === canvas.width && H === canvas.height) return;
    canvas.width = W; canvas.height = H;
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener("resize", resize);
  const io = "IntersectionObserver" in window ? new IntersectionObserver((en) => { S.visible = en[0].isIntersecting; }) : null;
  io?.observe(canvas);
  const t0 = performance.now();
  let cancelled = false;
  const frame = (now: number) => {
    if (cancelled) return;
    requestAnimationFrame(frame);
    if (!S.visible || S.off) return;
    gl.uniform2f(U.uRes!, canvas.width, canvas.height);
    gl.uniform1f(U.uTime!, reduce ? 4 : (now - t0) / 1000);
    gl.uniform1f(U.uP!, S.p);
    gl.uniform1f(U.uLift!, S.lift);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  requestAnimationFrame(frame);
  return S;
}
