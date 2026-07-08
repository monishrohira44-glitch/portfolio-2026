"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  aiProjects,
  experience,
  experienceProjects,
  journal,
  type Project,
} from "@/lib/projects";

const MONO = { fontFamily: "var(--font-plex-mono), monospace" } as const;
const DISPLAY = { fontFamily: "var(--font-anton), sans-serif" } as const;
const ACCENT = "#ff4d00";
const EXPERIENCE_ACCENT = "#2547d0";
const FRAME_MOTION =
  "motion-frame transition-[opacity_0.4s_ease-in-out,transform_0.4s_cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform]";
const SLIDE_MOTION =
  "transition-[opacity_0.8s_ease-in-out,transform_1.2s_ease-out] will-change-[opacity,transform]";

type Mode = "work" | "about" | "contact";
type WorkView = "projects" | "experience";

/* ---------- theme engine ---------- */

export type Theme = {
  name: "dark" | "light";
  canvas: string;
  text: string;
  body: string;
  border: string;
  chipBorder: string;
  inputBorder: string;
  inputFocus: string;
  hoverRow: string;
  stripIdle: string;
  stripActive: string;
  tick: string;
  buttonBg: string;
  buttonText: string;
};

const DARK: Theme = {
  name: "dark",
  canvas: "#050505",
  text: "text-zinc-100",
  body: "text-zinc-300",
  border: "border-zinc-800/60",
  chipBorder: "border-zinc-700",
  inputBorder: "border-zinc-800/60",
  inputFocus: "focus:border-zinc-100",
  hoverRow: "hover:bg-white/5",
  stripIdle: "#3d3d3d",
  stripActive: "#f4f4f5",
  tick: "rgba(255,255,255,0.35)",
  buttonBg: "#f4f4f5",
  buttonText: "#050505",
};

const LIGHT: Theme = {
  name: "light",
  canvas: "#fcfaf5",
  text: "text-black",
  body: "text-zinc-700",
  border: "border-zinc-300",
  chipBorder: "border-zinc-300",
  inputBorder: "border-zinc-300",
  inputFocus: "focus:border-black",
  hoverRow: "hover:bg-black/5",
  stripIdle: "#c9c5bb",
  stripActive: "#111111",
  tick: "rgba(0,0,0,0.4)",
  buttonBg: "#111111",
  buttonText: "#fcfaf5",
};

function useClock() {
  const [time, setTime] = useState("--:-- --");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        })
          .format(new Date())
          .toUpperCase(),
      );
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* Fade overlays when `trigger` changes — tuned for wheel / tab switches. */
function Fade({
  trigger,
  children,
  className = "",
  duration = 400,
}: {
  trigger: string | number;
  children: React.ReactNode;
  className?: string;
  duration?: number;
}) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(false);
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, [trigger]);
  return (
    <div
      className={className}
      style={{
        transition: `opacity ${duration}ms ease-in-out, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0) scale(1)" : "translateY(6px) scale(0.985)",
      }}
    >
      {children}
    </div>
  );
}

/*
 * Media carousel — the "upper tier" presentation layer.
 * Layer order (bottom → top): gradient poster fallback, image slideshow, video.
 * Images run a gentle 1.0 → 1.05 scale-up with cross-fade while the video
 * buffers; once the video can play through, it cross-fades into an automated
 * loop and holds focus.
 */
function MediaCarousel({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const media = project.media;
  const [slide, setSlide] = useState(0);
  const [videoFocus, setVideoFocus] = useState(false);
  const [entered, setEntered] = useState(false);

  // reset the stack whenever the film strip lands on a new index
  useEffect(() => {
    setSlide(0);
    setVideoFocus(false);
    setEntered(false);
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, [project.slug]);

  // slideshow loop while the video hasn't taken focus
  useEffect(() => {
    if (!media || videoFocus || media.images.length < 2) return;
    const id = setInterval(
      () => setSlide((s) => (s + 1) % media.images.length),
      2800,
    );
    return () => clearInterval(id);
  }, [media, videoFocus, project.slug]);

  return (
    <div
      className={`overflow-hidden ${FRAME_MOTION} ${
        entered ? "opacity-100 scale-100" : "opacity-0 scale-[0.97]"
      } ${className}`}
    >
      {/* fallback poster always sits at the bottom of the stack */}
      <PosterFill project={project} variant={0} />

      {/* image slideshow */}
      {media?.images.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={`${project.title} / frame ${i + 1}`}
          className={`absolute inset-0 h-full w-full object-cover ${SLIDE_MOTION} ${
            i === slide && !videoFocus
              ? "opacity-100 scale-[1.05]"
              : "opacity-0 scale-100"
          }`}
        />
      ))}

      {/* video layer — cross-fades in and loops once it can play through */}
      {media?.video && (
        <video
          key={media.video}
          src={media.video}
          autoPlay
          muted
          playsInline
          loop
          onCanPlayThrough={() => setVideoFocus(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-400 ease-in-out ${
            videoFocus ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

/* Gradient fill + film texture used inside cards (absolute stack layer). */
function PosterFill({
  project,
  variant = 0,
}: {
  project: Project;
  variant?: 0 | 1 | 2;
}) {
  const { from, to } = project.palette;
  const gradients = [
    `radial-gradient(120% 90% at 15% 10%, ${from} 0%, transparent 60%), radial-gradient(110% 100% at 90% 90%, ${to} 0%, transparent 65%), linear-gradient(160deg, ${from}, ${to})`,
    `radial-gradient(100% 100% at 80% 15%, ${to} 0%, transparent 60%), linear-gradient(200deg, ${to}, ${from})`,
    `radial-gradient(120% 100% at 20% 85%, ${from} 0%, transparent 55%), linear-gradient(120deg, ${to}, ${from})`,
  ];
  return (
    <div
      className="absolute inset-0"
      style={{ backgroundImage: gradients[variant] }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--poster-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--poster-grid) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, var(--poster-grain) 3px, var(--poster-grain) 4px)",
        }}
      />
    </div>
  );
}

/* One "photograph" card — a still image when provided, else the gradient poster. */
function Card({
  project,
  variant = 0,
  image,
  className = "",
  entered = true,
  style,
}: {
  project: Project;
  variant?: 0 | 1 | 2;
  image?: string;
  className?: string;
  entered?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`overflow-hidden shadow-2xl ${FRAME_MOTION} ${
        entered ? "opacity-100 scale-100" : "opacity-0 scale-[0.94]"
      } ${className}`}
      style={style}
    >
      <PosterFill project={project} variant={variant} />
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

export default function PortfolioView() {
  const [mode, setMode] = useState<Mode>("work");
  const [workView, setWorkView] = useState<WorkView>("projects");
  const [active, setActive] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showCase, setShowCase] = useState(false);
  const [stageEntered, setStageEntered] = useState(true);
  const clock = useClock();
  const wheelLock = useRef(0);

  const isExperienceView = mode === "work" && workView === "experience";
  const base = isDarkMode ? DARK : LIGHT;
  // subtle workspace shift while the professional-experience view is active
  const t: Theme = isExperienceView
    ? {
        ...base,
        canvas: isDarkMode ? "#0a0a0c" : "#f5f2ea",
        stripActive: isDarkMode ? "#8fa3ff" : EXPERIENCE_ACCENT,
      }
    : base;
  const list = workView === "projects" ? aiProjects : experienceProjects;
  const project = list[active];
  const total = String(list.length).padStart(2, "0");

  const openWorkView = useCallback((view: WorkView) => {
    setMode("work");
    setShowCase(false);
    setWorkView((prev) => {
      if (prev !== view) setActive(0);
      return view;
    });
  }, []);

  const go = useCallback(
    (dir: number) => setActive((a) => (a + dir + list.length) % list.length),
    [list.length],
  );

  // Sync theme + workspace profile onto the document root for global CSS tokens.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(isDarkMode ? "dark" : "light");
    root.dataset.workView = isExperienceView ? "experience" : "default";
    root.style.setProperty("--canvas", t.canvas);
    document.body.style.backgroundColor = t.canvas;
    document.body.style.color = isDarkMode ? "#f4f4f5" : "#0a0a0a";
  }, [isDarkMode, isExperienceView, t.canvas]);

  // Re-run the stage motion profile on project / tab switches.
  useEffect(() => {
    setStageEntered(false);
    const id = requestAnimationFrame(() => setStageEntered(true));
    return () => cancelAnimationFrame(id);
  }, [project.slug, workView]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (mode !== "work" || showCase) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") go(1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, go, showCase]);

  const onWheel = useCallback(
    (e: React.WheelEvent) => {
      if (mode !== "work" || showCase) return;
      const now = Date.now();
      if (now - wheelLock.current < 650) return;
      if (Math.abs(e.deltaY) < 12 && Math.abs(e.deltaX) < 12) return;
      wheelLock.current = now;
      go(e.deltaY + e.deltaX > 0 ? 1 : -1);
    },
    [mode, go, showCase],
  );

  return (
    <div
      onWheel={onWheel}
      className={`relative h-screen w-screen overflow-hidden transition-colors duration-500 ease-out ${t.text}`}
      style={{ backgroundColor: "var(--canvas, " + t.canvas + ")" }}
    >
      {/* ================= header ================= */}
      <header
        className="absolute top-0 inset-x-0 z-40 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center px-5 md:px-8 py-4 gap-3"
        style={MONO}
      >
        {/* left: location // time */}
        <div
          className="text-[0.65rem] tracking-[0.08em] uppercase whitespace-nowrap"
          suppressHydrationWarning
        >
          Bengaluru, (IN) <span className="opacity-50">//</span> ● {clock}
        </div>

        {/* center: ai projects — logo — inspired — experience */}
        <div className="hidden md:flex items-center gap-10 justify-center">
          <button
            onClick={() => openWorkView("projects")}
            className="text-[0.65rem] tracking-[0.08em] uppercase cursor-pointer transition-colors"
            style={{
              color:
                mode === "work" && workView === "projects" ? ACCENT : undefined,
            }}
          >
            AI Projects<sup className="text-[0.5rem]">({aiProjects.length})</sup>
          </button>
          <button
            onClick={() => {
              openWorkView("projects");
              setActive(0);
            }}
            className="text-center leading-[0.95] uppercase text-lg cursor-pointer"
            style={DISPLAY}
          >
            Monish
            <br />
            Rohira<span className="text-[0.6rem] align-super">®</span>
          </button>
          <button
            onClick={() => setMode("about")}
            className="text-[0.65rem] tracking-[0.08em] uppercase cursor-pointer"
          >
            Inspired<sup className="text-[0.5rem]">({journal.length})</sup>
          </button>
          <button
            onClick={() => openWorkView("experience")}
            className="text-[0.65rem] tracking-[0.08em] uppercase cursor-pointer transition-colors"
            style={{
              color: isExperienceView
                ? isDarkMode
                  ? "#8fa3ff"
                  : EXPERIENCE_ACCENT
                : undefined,
            }}
          >
            Experience
            <sup className="text-[0.5rem]">({experienceProjects.length})</sup>
          </button>
        </div>

        {/* right: index about contact */}
        <nav className="flex justify-end gap-6 text-[0.65rem] tracking-[0.08em] uppercase">
          {(["work", "about", "contact"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setShowCase(false);
              }}
              className="cursor-pointer transition-colors"
              style={{ color: mode === m ? ACCENT : undefined }}
            >
              {m === "work" ? "Index" : m}
            </button>
          ))}
        </nav>
      </header>

      {/* ================= work: home stage ================= */}
      {mode === "work" && (
        <div className="h-full flex flex-col pt-14">
          {/* stage */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center">
            {/* left tagline — fades on wheel / tab switches */}
            <Fade trigger={project.slug} duration={400} className="absolute left-5 md:left-8 top-[22%] z-10 text-2xl md:text-3xl tracking-tight leading-tight max-w-[11rem] md:max-w-[12rem] xl:max-w-[19rem]">
              <span className="font-bold">STRATEGIC THINKER.</span>
              <br />
              <span className="opacity-80">SMART STRATEGY.</span>
            </Fade>
            {/* right tagline */}
            <Fade trigger={project.slug} duration={400} className="absolute right-5 md:right-8 top-[22%] z-10 text-right text-2xl md:text-3xl tracking-tight leading-tight max-w-[11rem] md:max-w-[12rem] xl:max-w-[19rem]">
              <span className="opacity-80">THOUGHTFUL EXECUTION.</span>
              <br />
              <span className="font-bold">BOLD PRODUCTS.</span>
            </Fade>

            {/* card fan */}
            <div className="relative z-0">
              <div className="relative h-[44vh] md:h-[52vh] aspect-[3/4]">
                <Card
                  project={project}
                  variant={1}
                  image={project.media?.images[1]}
                  entered={stageEntered}
                  className="absolute -left-[42%] top-[10%] w-[74%] h-[76%] -rotate-6 z-0"
                  style={{ transitionDelay: stageEntered ? "60ms" : "0ms" }}
                />
                <Card
                  project={project}
                  variant={2}
                  image={project.media?.images[2]}
                  entered={stageEntered}
                  className="absolute -right-[40%] top-[4%] w-[66%] h-[84%] rotate-[5deg] z-0"
                  style={{ transitionDelay: stageEntered ? "120ms" : "0ms" }}
                />
                {/* upper tier presentation box — slideshow / video stack */}
                <MediaCarousel
                  project={project}
                  className="absolute inset-0 z-10 shadow-2xl"
                />
                {/* open the project */}
                <button
                  onClick={() => setShowCase(true)}
                  className="absolute -right-[34%] bottom-[10%] z-20 w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-center cursor-pointer transition-transform duration-500 ease-out hover:scale-110"
                  style={{
                    ...MONO,
                    backgroundColor: t.buttonBg,
                    color: t.buttonText,
                  }}
                >
                  <span className="text-[0.55rem] tracking-[0.08em] uppercase leading-relaxed">
                    Open
                    <br />
                    the project
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* film strip */}
          <FilmStrip t={t} list={list} active={active} setActive={setActive} />

          {/* footer */}
          <footer
            className="grid grid-cols-3 items-center px-5 md:px-8 py-3 text-[0.6rem] tracking-[0.08em] uppercase"
            style={MONO}
          >
            <div className="flex gap-6">
              <span>©2026</span>
              <span className="hidden md:inline opacity-60">
                Last update: Jul 2026
              </span>
              <a
                href="https://www.linkedin.com/in/monishrohira/"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2"
              >
                In
              </a>
            </div>
            <div className="flex items-center justify-center gap-4">
              <button onClick={() => go(-1)} className="cursor-pointer">
                ◀◀
              </button>
              <span className="tabular-nums">
                {String(active + 1).padStart(2, "0")}{" "}
                <span className="opacity-50">//</span> {total}
              </span>
              <button onClick={() => go(1)} className="cursor-pointer">
                ▶▶
              </button>
            </div>
            <div className="flex justify-end gap-5 items-center">
              <button
                onClick={() => setIsDarkMode((d) => !d)}
                className="lowercase cursor-pointer"
              >
                [theme: {isDarkMode ? "dark" : "light"}]
              </button>
            </div>
          </footer>
        </div>
      )}

      {/* ================= about / contact ================= */}
      {mode === "about" && <AboutView t={t} />}
      {mode === "contact" && <ContactView t={t} />}

      {/* ================= case overlay ================= */}
      {showCase && mode === "work" && (
        <CaseOverlay t={t} project={project} onClose={() => setShowCase(false)} />
      )}
    </div>
  );
}

/* ============================ FILM STRIP ============================ */

function FilmStrip({
  t,
  list,
  active,
  setActive,
}: {
  t: Theme;
  list: Project[];
  active: number;
  setActive: (i: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [offset, setOffset] = useState(0);

  const center = useCallback(() => {
    const el = itemRefs.current[active];
    const c = containerRef.current;
    if (el && c) {
      setOffset(el.offsetLeft + el.offsetWidth / 2 - c.offsetWidth / 2);
    }
  }, [active, list]);

  useEffect(() => {
    center();
    window.addEventListener("resize", center);
    return () => window.removeEventListener("resize", center);
  }, [center]);

  return (
    <div className={`border-t ${t.border}`}>
      {/* ruler ticks */}
      <div
        className="h-3 w-full"
        style={{
          backgroundImage: `repeating-linear-gradient(to right, ${t.tick} 0px, ${t.tick} 1px, transparent 1px, transparent 8px)`,
        }}
      />
      {/* names carousel */}
      <div ref={containerRef} className="overflow-hidden select-none">
        <div
          className="flex items-baseline gap-[4.5vw] w-max py-1 md:py-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(${-offset}px)` }}
        >
          {list.map((p, i) => (
            <button
              key={p.slug}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              onClick={() => setActive(i)}
              className="uppercase whitespace-nowrap cursor-pointer transition-colors duration-400 ease-in-out text-[7vw] md:text-[2.6vw] leading-none"
              style={{
                ...DISPLAY,
                color: i === active ? t.stripActive : t.stripIdle,
              }}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================ CASE OVERLAY ============================ */

function CaseOverlay({
  t,
  project,
  onClose,
}: {
  t: Theme;
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="absolute inset-0 z-50 overflow-y-auto no-scrollbar transition-colors duration-500 ease-out"
      style={{ backgroundColor: "var(--canvas, " + t.canvas + ")" }}
    >
      <div
        className="sticky top-0 z-10 flex items-center justify-between px-5 md:px-8 py-4"
        style={{ ...MONO, backgroundColor: t.canvas }}
      >
        <span className="text-[0.65rem] tracking-[0.08em] uppercase opacity-60">
          Case // {project.index} / {project.category}
        </span>
        <button
          onClick={onClose}
          className="text-[0.65rem] tracking-[0.08em] uppercase cursor-pointer hover:text-[color:var(--a)]"
          style={{ ["--a" as string]: ACCENT }}
        >
          Close ✕
        </button>
      </div>

      <div className="px-5 md:px-8 pb-16">
        <Fade trigger={project.slug}>
          <h1
            className="uppercase leading-[0.9] text-[15vw] md:text-[9vw]"
            style={DISPLAY}
          >
            {project.title}
          </h1>

          <div className="relative mt-6 h-[38vh] md:h-[55vh]">
            <MediaCarousel project={project} className="absolute inset-0" />
          </div>

          <div className="mt-10 grid md:grid-cols-[1fr_2fr] gap-10">
            <dl className="space-y-5 text-[0.7rem] tracking-[0.08em] uppercase" style={MONO}>
              <div>
                <dt className="opacity-50">Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt className="opacity-50">Credits</dt>
                <dd>{project.credits}</dd>
              </div>
              <div>
                <dt className="opacity-50">Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt className="opacity-50">Impact</dt>
                <dd style={{ color: ACCENT }}>{project.metric}</dd>
              </div>
              <div>
                <dt className="opacity-50">Stack</dt>
                <dd className="flex flex-wrap gap-2 mt-1 normal-case">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className={`border ${t.chipBorder} rounded-full px-3 py-1`}
                    >
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
              {project.link && (
                <div>
                  <dt className="opacity-50">Live</dt>
                  <dd>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4"
                      style={{ color: ACCENT }}
                    >
                      Open the project ↗
                    </a>
                  </dd>
                </div>
              )}
            </dl>

            <div>
              <p className={`text-lg md:text-2xl leading-snug ${t.body}`}>
                {project.summary}
              </p>
              {(project.problem || project.vision) && (
                <div className={`mt-8 border-t ${t.border} space-y-8 pt-8`}>
                  {project.problem && (
                    <div>
                      <h3
                        className="text-[0.7rem] tracking-[0.08em] uppercase opacity-50 mb-2"
                        style={MONO}
                      >
                        Problem
                      </h3>
                      <p className={`text-sm md:text-base leading-relaxed ${t.body}`}>
                        {project.problem}
                      </p>
                    </div>
                  )}
                  {project.vision && (
                    <div>
                      <h3
                        className="text-[0.7rem] tracking-[0.08em] uppercase opacity-50 mb-2"
                        style={MONO}
                      >
                        Vision
                      </h3>
                      <p className={`text-sm md:text-base leading-relaxed ${t.body}`}>
                        {project.vision}
                      </p>
                    </div>
                  )}
                </div>
              )}
              <div className={`mt-8 border-t ${t.border}`}>
                {project.highlights.map((h, i) => (
                  <div
                    key={i}
                    className={`grid grid-cols-[3rem_1fr] gap-4 border-b ${t.border} py-4`}
                  >
                    <span className="text-[0.7rem] opacity-50" style={MONO}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className={`text-sm md:text-base ${t.body}`}>{h}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
}

/* ============================ ABOUT ============================ */

const toolGroups = [
  {
    label: "Product & Design",
    items: ["Figma", "Canva", "ChatPRD", "Google AI Studio", "Cursor"],
  },
  {
    label: "AI & Prototyping",
    items: [
      "Claude Code",
      "Codex",
      "Lovable",
      "Replit",
      "V0",
      "NotebookLM",
      "RAG pipelines",
      "Agentic workflows",
    ],
  },
  {
    label: "PM Frameworks",
    items: ["ICE", "PRD", "Jobs to Be Done", "OKR", "2×2 Mapping", "Cohorts"],
  },
];

const stats: [string, string][] = [
  ["7+", "years across product"],
  ["80+", "structured user interviews"],
  ["5", "AI builds shipped in 2025"],
  ["3", "ventures founded & led"],
];

function AboutView({ t }: { t: Theme }) {
  return (
    <div className="h-full overflow-y-auto no-scrollbar px-5 md:px-8 pt-24 pb-16">
      <Fade trigger="about">
        <div className="text-[0.7rem] tracking-[0.08em] uppercase opacity-60 mb-4" style={MONO}>
          About // Monish Rohira
        </div>
        <h1
          className="uppercase leading-[0.92] text-[9vw] md:text-[5vw] max-w-6xl"
          style={DISPLAY}
        >
          Results-driven AI PM. 7+ years. Proven 0-to-1 builder.
        </h1>
        <p className={`mt-8 max-w-2xl text-sm md:text-base ${t.body}`}>
          I work across SaaS, marketplaces, HealthTech and Mobility, driving
          adoption growth, reducing operational overhead, and translating LLM
          and agentic-AI research into product decisions. 80+ structured user
          interviews, dual-sided platform models, and hands-on building with
          Claude Code, RAG pipelines, V0 and Replit.
        </p>

        <div className={`mt-12 grid grid-cols-2 md:grid-cols-4 border-t ${t.border}`}>
          {stats.map(([n, label]) => (
            <div key={label} className={`py-6 md:py-8 border-b md:border-b-0 ${t.border}`}>
              <div className="text-4xl md:text-6xl" style={DISPLAY}>
                {n}
              </div>
              <div
                className="mt-2 text-[0.7rem] tracking-[0.08em] uppercase opacity-50"
                style={MONO}
              >
                {label}
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-14 mb-4 text-[0.7rem] tracking-[0.08em] uppercase opacity-60" style={MONO}>
          Experience
        </h2>
        <div className={`border-t ${t.border}`}>
          {experience.map((e) => (
            <div
              key={e.period}
              className={`grid md:grid-cols-[1fr_1fr_2fr] gap-2 md:gap-4 border-b ${t.border} py-5`}
            >
              <span className="text-[0.7rem] tracking-[0.08em] uppercase opacity-50" style={MONO}>
                {e.period}
              </span>
              <div>
                <div className="text-lg md:text-xl uppercase" style={DISPLAY}>
                  {e.role}
                </div>
                <div className="text-[0.7rem] tracking-[0.08em] uppercase opacity-50 mt-1" style={MONO}>
                  {e.org}
                </div>
              </div>
              <ul className="space-y-1.5">
                {e.notes.map((n) => (
                  <li key={n} className={`text-sm ${t.body}`}>
                    / {n}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="mt-14 mb-4 text-[0.7rem] tracking-[0.08em] uppercase opacity-60" style={MONO}>
          Tools & Frameworks
        </h2>
        <div className="grid md:grid-cols-3 gap-8 pb-6">
          {toolGroups.map((g) => (
            <div key={g.label}>
              <div className="text-[0.7rem] tracking-[0.08em] uppercase opacity-50 mb-3" style={MONO}>
                {g.label}
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((tool) => (
                  <span
                    key={tool}
                    className={`text-[0.65rem] tracking-[0.06em] uppercase border ${t.chipBorder} rounded-full px-3 py-1.5 ${t.body}`}
                    style={MONO}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-6 mb-4 text-[0.7rem] tracking-[0.08em] uppercase opacity-60" style={MONO}>
          Inspired / learning in public
        </h2>
        <div className={`border-t ${t.border} pb-10`}>
          {journal.map((j) => (
            <a
              key={j.index}
              href="https://www.linkedin.com/in/monishrohira/"
              target="_blank"
              rel="noreferrer"
              className={`grid md:grid-cols-[3rem_1fr_8rem] gap-2 items-baseline border-b ${t.border} py-4 ${t.hoverRow} transition-colors px-1`}
            >
              <span className="text-[0.7rem] opacity-50" style={MONO}>
                {j.index}
              </span>
              <span className="text-sm md:text-lg uppercase" style={DISPLAY}>
                {j.title}
              </span>
              <span
                className="text-[0.65rem] tracking-[0.06em] uppercase opacity-50 md:text-right"
                style={MONO}
              >
                {j.date}
              </span>
            </a>
          ))}
        </div>
      </Fade>
    </div>
  );
}

/* ============================ CONTACT ============================ */

type Status = "idle" | "sending" | "sent" | "error";

function ContactView({ t }: { t: Theme }) {
  const [status, setStatus] = useState<Status>("idle");
  const fields = useMemo(
    () => [
      { name: "name", label: "01 / Your name", type: "text", required: true },
      { name: "email", label: "02 / Email", type: "email", required: true },
      { name: "company", label: "03 / Company / role", type: "text", required: false },
    ],
    [],
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="h-full overflow-y-auto no-scrollbar px-5 md:px-8 pt-24 pb-16">
      <Fade trigger="contact">
        <div className="text-[0.7rem] tracking-[0.08em] uppercase opacity-60 mb-4" style={MONO}>
          Contact // Bengaluru, (IN)
        </div>
        <h1 className="uppercase leading-[0.92] text-[11vw] md:text-[7vw]" style={DISPLAY}>
          Got a vision?
          <br />
          Let&apos;s make it real.
        </h1>
        <p className={`mt-6 max-w-xl text-sm md:text-base ${t.body}`}>
          Open to AI Product Manager roles and 0-to-1 collaborations. Have a
          problem worth solving? Let&apos;s talk.
        </p>

        <div className="mt-12 grid md:grid-cols-2 gap-12 pb-10">
          <form onSubmit={handleSubmit} className="space-y-7">
            {fields.map((f) => (
              <label key={f.name} className="block">
                <span
                  className="text-[0.7rem] tracking-[0.08em] uppercase opacity-50"
                  style={MONO}
                >
                  {f.label}
                </span>
                <input
                  name={f.name}
                  type={f.type}
                  required={f.required}
                  className={`mt-2 w-full bg-transparent border-b ${t.inputBorder} ${t.inputFocus} outline-none py-2.5 text-lg placeholder-transparent transition-colors`}
                />
              </label>
            ))}
            <label className="block">
              <span
                className="text-[0.7rem] tracking-[0.08em] uppercase opacity-50"
                style={MONO}
              >
                04 / The vision
              </span>
              <textarea
                name="message"
                required
                rows={3}
                className={`mt-2 w-full bg-transparent border-b ${t.inputBorder} ${t.inputFocus} outline-none py-2.5 text-lg resize-none transition-colors`}
              />
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className="uppercase text-3xl md:text-5xl cursor-pointer disabled:opacity-40 transition-colors hover:text-[color:var(--a)]"
              style={{ ...DISPLAY, ["--a" as string]: ACCENT }}
            >
              {status === "sending" ? "Sending…" : "Send it →"}
            </button>
            {status === "sent" && (
              <p className="text-[0.75rem] tracking-[0.06em] uppercase" style={{ ...MONO, color: ACCENT }}>
                Received. I&apos;ll get back within 24h.
              </p>
            )}
            {status === "error" && (
              <p className="text-[0.75rem] tracking-[0.06em] uppercase" style={{ ...MONO, color: ACCENT }}>
                Something broke. Email me directly instead.
              </p>
            )}
          </form>

          <dl className="space-y-7" style={MONO}>
            {[
              ["Email", "monishrohira44@gmail.com", "mailto:monishrohira44@gmail.com"],
              ["Phone", "+91 90033 02632", ""],
              ["LinkedIn", "in/monishrohira ↗", "https://www.linkedin.com/in/monishrohira/"],
              ["Base", "Bengaluru, India / open to remote", ""],
            ].map(([label, value, href]) => (
              <div key={label}>
                <dt className="text-[0.7rem] tracking-[0.08em] uppercase opacity-40 mb-1">
                  {label}
                </dt>
                <dd className="text-base">
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="underline underline-offset-4 hover:text-[color:var(--a)]"
                      style={{ ["--a" as string]: ACCENT }}
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Fade>
    </div>
  );
}
