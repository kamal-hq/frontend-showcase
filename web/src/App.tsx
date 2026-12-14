import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Clipboard,
  Download,
  ExternalLink,
  GitFork,
  Grid2X2,
  Maximize2,
  Menu,
  Monitor,
  RefreshCw,
  Search,
  Shuffle,
  Smartphone,
  Tablet,
  X,
} from "lucide-react";
import { BOILERPLATE_TEMPLATE_PATH, NOTES } from "./data/notes";
import { CATEGORIES, CATEGORY_COLORS, PROJECTS } from "./data/projects";
import { LegalModal, type ShowcaseLegalTab } from "./components/LegalModal";
import { ProjectThumbnail } from "./components/ProjectThumbnail";
import { SITE_CONFIG } from "./data/site";
import type { Category, Project, Viewport } from "./types/archive";

const quickTags = ["javascript", "css", "game", "animation", "interactive", "layout"];

function ParticleOrb({ countLabel }: { countLabel: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = ["#4eb5ff", "#ff9a3c", "#e8f4ff"];
    const particles = Array.from({ length: 220 }, (_, i) => {
      const band = ((i * 47) % 100) / 100 - 0.5;
      const ring = i % 3 === 0 ? 0.68 : 1;
      const baseAngle = (i / 220) * Math.PI * 2;
      const speed = (0.18 + ((i * 19) % 100) / 320) * (ring < 1 ? 1.35 : 0.9);
      return {
        angle: baseAngle,
        speed,
        radiusRatio: (0.28 + band * 0.16) * ring,
        waveOffset: i * 0.37,
        waveAmp: 0.03 + (i % 5) * 0.008,
        size: 1.1 + (i % 3) * 0.7,
        color: palette[i % 7 < 3 ? 0 : i % 7 < 5 ? 1 : 2],
        twinkleSpeed: 1.4 + (i % 7) * 0.35,
        phase: (i % 20) * 0.31,
      };
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 600;
    let height = 480;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(200, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.08;
      ptr.y += (ptr.ty - ptr.y) * 0.08;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + ptr.x * 10;
      const cy = height * 0.5 + ptr.y * 8;
      const scale = Math.min(width, height * 1.25);
      const tilt = -0.14 + ptr.x * 0.05;

      // Ambient galaxy core glow
      const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 0.44);
      glow.addColorStop(0, "rgba(78, 181, 255, 0.14)");
      glow.addColorStop(0.55, "rgba(255, 154, 60, 0.07)");
      glow.addColorStop(1, "rgba(8, 9, 11, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      // Outer cyan orbital ellipse
      ctx.beginPath();
      ctx.ellipse(0, 0, scale * 0.36, scale * 0.21, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(87, 184, 255, 0.24)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inner amber orbital ellipse
      ctx.beginPath();
      ctx.ellipse(0, 0, scale * 0.24, scale * 0.14, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 147, 67, 0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Orbiting particles with harmonic wave & glow halos
      for (const p of particles) {
        if (!reduceMotion) {
          p.angle += p.speed * dt;
        }
        const a = p.angle;
        const r = scale * p.radiusRatio;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r * 0.42 + Math.sin(a * 3 + p.waveOffset) * scale * p.waveAmp;
        const pulse = reduceMotion ? 0.8 : 0.48 + 0.52 * Math.sin(t * p.twinkleSpeed + p.phase);
        const radius = p.size * (0.8 + pulse * 0.65);

        ctx.globalAlpha = 0.22 + pulse * 0.18;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, radius * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 0.6 + pulse * 0.4;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.globalAlpha = 1;

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleLeave = () => {
    pointerRef.current.tx = 0;
    pointerRef.current.ty = 0;
  };

  return (
    <div
      ref={wrapRef}
      className="orb-wrap"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <canvas ref={canvasRef} className="orb-canvas" aria-hidden="true" />
      <span className="orb-label">{countLabel}</span>
    </div>
  );
}

function ProjectArtwork({ project, large = false }: { project: Project; large?: boolean }) {
  const accent = CATEGORY_COLORS[project.category];
  return (
    <div
      className={`project-art ${large ? "project-art-large" : ""}`}
      style={{ "--accent": accent } as React.CSSProperties}
    >
      <div className="art-grid" />
      <span className="art-index">{String(project.id).padStart(2, "0")}</span>
      <ProjectThumbnail project={project} accent={accent} />
      <span className="art-line" />
    </div>
  );
}

function ActionButton({
  children,
  onClick,
  primary,
}: {
  children: React.ReactNode;
  onClick: () => void;
  primary?: boolean;
}) {
  return (
    <button type="button" className={`action-button ${primary ? "primary" : ""}`} onClick={onClick}>
      {children}
    </button>
  );
}

function ProjectCard({
  project,
  large,
  onPreview,
  onOpen,
}: {
  project: Project;
  large?: boolean;
  onPreview: (project: Project) => void;
  onOpen: (project: Project) => void;
}) {
  return (
    <article className={`project-card ${large ? "featured-card" : ""}`}>
      <ProjectArtwork project={project} large={large} />
      <div className="project-copy">
        <div className="project-meta">
          <span style={{ color: CATEGORY_COLORS[project.category] }}>
            {project.category}
            {project.featured && <span className="featured-pill">Featured</span>}
          </span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
        <div className="card-actions">
          <ActionButton primary onClick={() => onPreview(project)}>
            <Maximize2 size={13} /> Live preview
          </ActionButton>
          <ActionButton onClick={() => onOpen(project)}>
            Open <ArrowUpRight size={13} />
          </ActionButton>
        </div>
      </div>
    </article>
  );
}

function PreviewModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const width = viewport === "desktop" ? "100%" : viewport === "tablet" ? "768px" : "390px";
  const accent = CATEGORY_COLORS[project.category];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} preview`}
      onMouseDown={onClose}
    >
      <div className="preview-modal" onMouseDown={(e) => e.stopPropagation()}>
        <header className="modal-bar">
          <div className="modal-title">
            <span className="modal-dot" style={{ background: accent }} />
            <div>
              <strong>{project.title}</strong>
              <span>
                {project.category} · {project.year}
              </span>
            </div>
          </div>
          <div className="viewport-switcher">
            {([
              ["desktop", Monitor],
              ["tablet", Tablet],
              ["mobile", Smartphone],
            ] as const).map(([name, Icon]) => (
              <button
                type="button"
                key={name}
                className={viewport === name ? "active" : ""}
                onClick={() => setViewport(name)}
                title={name}
              >
                <Icon size={15} /> <span>{name}</span>
              </button>
            ))}
          </div>
          <div className="modal-tools">
            <button type="button" onClick={() => setReloadKey((key) => key + 1)} title="Reload">
              <RefreshCw size={16} />
            </button>
            <button
              type="button"
              onClick={() => window.open(project.path, "_blank", "noopener,noreferrer")}
              title="Open in new tab"
            >
              <ExternalLink size={16} />
            </button>
            <button type="button" onClick={onClose} title="Close preview">
              <X size={18} />
            </button>
          </div>
        </header>
        <div className="preview-stage">
          <iframe
            key={reloadKey}
            title={project.title}
            src={project.path}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            style={{ width, maxWidth: "100%" }}
          />
        </div>
        <footer className="modal-footer">
          <code>{project.path}</code>
          <span>{project.description}</span>
        </footer>
      </div>
    </div>
  );
}

type NoteBlock =
  | { kind: "title"; text: string }
  | { kind: "section"; id: string; text: string }
  | { kind: "subsection"; text: string }
  | { kind: "item"; term: string; desc: string }
  | { kind: "code"; lines: string[] }
  | { kind: "text"; text: string };

function isCodeLike(line: string): boolean {
  const s = line.trim();
  if (!s) return false;
  return (
    s.startsWith("<") ||
    s.startsWith("@") ||
    s.startsWith("div") ||
    s.startsWith("body") ||
    s.startsWith("function ") ||
    s.startsWith("const ") ||
    s.startsWith("let ") ||
    s.startsWith("var ") ||
    s.startsWith("def ") ||
    s.startsWith("class ") ||
    s.startsWith("for ") ||
    s.startsWith("for(") ||
    s.startsWith("while ") ||
    s.startsWith("if ") ||
    s.startsWith("if(") ||
    s.startsWith("else") ||
    s.startsWith("return ") ||
    s.startsWith("print(") ||
    s.startsWith("console.") ||
    s.startsWith("npm ") ||
    s.startsWith("yarn ") ||
    s.startsWith("composer ") ||
    s.startsWith("gem ") ||
    s.startsWith("Install-Package") ||
    s.startsWith("{") ||
    s.startsWith("}") ||
    s.endsWith(";") ||
    s.endsWith("{")
  );
}

function parseNoteBlocks(raw: string): {
  blocks: NoteBlock[];
  sections: Array<{ id: string; text: string }>;
} {
  const lines = raw.split(/\r?\n/);
  const blocks: NoteBlock[] = [];
  const sections: Array<{ id: string; text: string }> = [];
  let codeBuf: string[] = [];

  const flushCode = () => {
    if (codeBuf.length) {
      blocks.push({ kind: "code", lines: codeBuf });
      codeBuf = [];
    }
  };

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushCode();
      return;
    }

    if (index === 0 && /^[A-Z0-9 ,&/:()-]{6,}$/.test(trimmed)) {
      flushCode();
      blocks.push({ kind: "title", text: trimmed });
      return;
    }

    // Main numbered sections or lecture/level headers
    if (
      /^\d+\.\s+[^.]{3,70}:?$/.test(trimmed) ||
      /^(Level\s+\d+|Lecture[- ]\d+|Variables and Data Types|Operators|Control Structures|Loops|Functions|Lists and Tuples|Dictionaries and Sets|File Handling|Exception Handling|Classes and Objects|Regular Expressions|Bootstrap|HTML|CSS|JavaScript|Python).*$/i.test(trimmed) &&
        trimmed.length <= 64 &&
        !trimmed.endsWith(";")
    ) {
      flushCode();
      const label = trimmed.replace(/:$/, "");
      const id = `sec-${sections.length + 1}`;
      sections.push({ id, text: label });
      blocks.push({ kind: "section", id, text: label });
      return;
    }

    // Bullet item "- term: description"
    const itemMatch = trimmed.match(/^-\s+([^:]{1,65}):\s*(.+)$/);
    if (itemMatch) {
      flushCode();
      blocks.push({ kind: "item", term: itemMatch[1].trim(), desc: itemMatch[2].trim() });
      return;
    }

    // Standalone bullet without colon
    if (trimmed.startsWith("- ")) {
      flushCode();
      blocks.push({ kind: "item", term: "", desc: trimmed.slice(2).trim() });
      return;
    }

    // Subheading ending in ":" (not CSS property with values or URL)
    if (
      trimmed.endsWith(":") &&
      trimmed.length <= 65 &&
      !trimmed.includes("http") &&
      !trimmed.includes("{") &&
      !trimmed.includes(";")
    ) {
      flushCode();
      blocks.push({ kind: "subsection", text: trimmed.slice(0, -1) });
      return;
    }

    // Code vs prose
    if (isCodeLike(rawLine) || (/^\s{2,}/.test(rawLine) && codeBuf.length > 0)) {
      codeBuf.push(rawLine);
      return;
    }

    flushCode();
    blocks.push({ kind: "text", text: trimmed });
  });

  flushCode();
  return { blocks, sections };
}

function StructuredNoteView({ content }: { content: string }) {
  const { blocks, sections } = useMemo(() => parseNoteBlocks(content), [content]);

  return (
    <div className="note-doc">
      {sections.length > 1 && (
        <div className="note-toc" aria-label="Jump to section">
          {sections.slice(0, 14).map((sec) => (
            <a key={sec.id} href={`#${sec.id}`}>
              {sec.text}
            </a>
          ))}
        </div>
      )}

      <div className="note-body">
        {blocks.map((block, idx) => {
          if (block.kind === "title") {
            return (
              <div key={idx} className="note-banner">
                {block.text}
              </div>
            );
          }
          if (block.kind === "section") {
            return (
              <h3 key={idx} id={block.id} className="note-section-h">
                {block.text}
              </h3>
            );
          }
          if (block.kind === "subsection") {
            return (
              <h4 key={idx} className="note-sub-h">
                {block.text}
              </h4>
            );
          }
          if (block.kind === "item") {
            return (
              <div key={idx} className="note-item">
                {block.term && <code className="note-term">{block.term}</code>}
                <span>{block.desc}</span>
              </div>
            );
          }
          if (block.kind === "code") {
            return (
              <pre key={idx} className="note-code">
                <code>{block.lines.join("\n")}</code>
              </pre>
            );
          }
          return (
            <p key={idx} className="note-p">
              {block.text}
            </p>
          );
        })}
      </div>
    </div>
  );
}

function NotesReader({ toast }: { toast: (message: string) => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(NOTES[0]);
  const [content, setContent] = useState<string>("Loading note...");
  const [loading, setLoading] = useState<boolean>(true);
  const cacheRef = useRef<Map<string, string>>(new Map());

  const filtered = NOTES.filter((note) => note.title.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const cached = cacheRef.current.get(selected.id);
    if (cached !== undefined) {
      setContent(cached);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setContent("Loading note...");
    fetch(selected.path)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        cacheRef.current.set(selected.id, text);
        if (!cancelled) {
          setContent(text);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setContent(`Could not load ${selected.path}.`);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [selected]);

  const copy = async () => {
    if (loading) return;
    await navigator.clipboard.writeText(content);
    toast("Note copied to clipboard");
  };

  const download = () => {
    if (loading) return;
    const anchor = document.createElement("a");
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    anchor.href = url;
    anchor.download = selected.filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="notes-layout">
      <aside className="notes-sidebar">
        <div className="eyebrow">
          <span>02</span> Reference library
        </div>
        <h1>Study notes</h1>
        <label className="notes-search">
          <Search size={15} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter notes..." />
        </label>
        <nav>
          {filtered.map((note, index) => (
            <button
              type="button"
              key={note.id}
              className={selected.id === note.id ? "active" : ""}
              onClick={() => setSelected(note)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {note.title}
              <ChevronRight size={14} />
            </button>
          ))}
        </nav>
        <a href={BOILERPLATE_TEMPLATE_PATH} target="_blank" rel="noopener noreferrer">
          Boilerplate website template <ArrowUpRight size={14} />
        </a>
      </aside>
      <section className="reader">
        <header>
          <div>
            <span className="filename">{selected.filename}</span>
            <h2>{selected.title}</h2>
          </div>
          <div className="reader-actions">
            <button type="button" onClick={() => void copy()} disabled={loading}>
              <Clipboard size={15} /> Copy content
            </button>
            <button type="button" onClick={download} disabled={loading}>
              <Download size={15} /> Download .txt
            </button>
          </div>
        </header>
        {loading ? <pre>{content}</pre> : <StructuredNoteView content={content} />}
        <footer>Personal reference · {selected.path}</footer>
      </section>
    </main>
  );
}

const SORT_OPTIONS = [
  { value: "featured", label: "Featured first" },
  { value: "newest", label: "Newest" },
  { value: "az", label: "A–Z" },
] as const;

function SortMenu({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const current = SORT_OPTIONS.find((item) => item.value === value) ?? SORT_OPTIONS[0];

  return (
    <div ref={rootRef} className="sort-dropdown">
      <button
        type="button"
        className={`sort-trigger ${open ? "open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{current.label}</span>
        <ChevronDown size={13} className={open ? "rotated" : ""} />
      </button>
      {open && (
        <div className="sort-popover" role="listbox" aria-label="Sort projects">
          {SORT_OPTIONS.map((item) => (
            <button
              key={item.value}
              type="button"
              role="option"
              aria-selected={item.value === value}
              className={`sort-option ${item.value === value ? "active" : ""}`}
              onClick={() => {
                onChange(item.value);
                setOpen(false);
              }}
            >
              <span>{item.label}</span>
              {item.value === value && <Check size={13} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<"projects" | "notes">("projects");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [tag, setTag] = useState("");
  const [sort, setSort] = useState("featured");
  const [preview, setPreview] = useState<Project | null>(null);
  const [legalTab, setLegalTab] = useState<ShowcaseLegalTab | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const toast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(""), 2200);
  };

  const filtered = useMemo(() => {
    const needle = query.toLowerCase();
    return PROJECTS.filter((project) => {
      const haystack = `${project.title} ${project.description} ${project.category} ${project.tags.join(" ")}`.toLowerCase();
      return (
        (!needle || haystack.includes(needle)) &&
        (category === "All" || project.category === category) &&
        (!tag || project.tags.includes(tag))
      );
    }).sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      if (sort === "newest") return b.year - a.year;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [query, category, tag, sort]);

  const mainResults = filtered;
  const unfiltered = !query && category === "All" && !tag;

  const openProject = (project: Project) => {
    window.open(project.path, "_blank", "noopener,noreferrer");
  };

  const randomProject = () => {
    const project = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
    setPreview(project);
    toast(`Random pick: ${project.title}`);
  };

  const reset = () => {
    setQuery("");
    setCategory("All");
    setTag("");
    toast("Filters reset");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => setView("projects")}>
          <span className="brand-mark">MK</span>
          <span>
            <strong>{SITE_CONFIG.owner}</strong>
            <small>{SITE_CONFIG.title}</small>
          </span>
        </button>
        <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
          <button
            type="button"
            className={view === "projects" ? "active" : ""}
            onClick={() => {
              setView("projects");
              setMenuOpen(false);
            }}
          >
            <Grid2X2 size={15} /> Projects gallery
          </button>
          <button
            type="button"
            className={view === "notes" ? "active" : ""}
            onClick={() => {
              setView("notes");
              setMenuOpen(false);
            }}
          >
            <BookOpen size={15} /> Study notes
          </button>
        </nav>
        <div className="header-actions">
          <span className="count-badge">
            {SITE_CONFIG.projectCount} projects · {SITE_CONFIG.notesCount} notes
          </span>
          {view === "projects" && <SortMenu value={sort} onChange={setSort} />}
          {SITE_CONFIG.github && (
            <a
              className="icon-button"
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
            >
              <GitFork size={17} />
            </a>
          )}
          <button type="button" className="random-button" onClick={randomProject}>
            <Shuffle size={15} /> Random project
          </button>
          <button type="button" className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
            <Menu size={20} />
          </button>
        </div>
      </header>

      {view === "notes" ? (
        <NotesReader toast={toast} />
      ) : (
        <main>
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow">
                <span>01</span> Selected experiments, 2023—25
              </div>
              <h1>
                Built to learn.
                <br />
                <em>Kept to remember.</em>
              </h1>
              <p>{SITE_CONFIG.tagline}</p>
              <div className="hero-stats">
                {[
                  [String(PROJECTS.length), "Total builds"],
                  [String(CATEGORIES.length).padStart(2, "0"), "Categories"],
                  [String(NOTES.length).padStart(2, "0"), "Study notes"],
                  ["00", "Dependencies"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <ParticleOrb countLabel={`${filtered.length} / ${PROJECTS.length}`} />
            <span className="hero-side-note">A living record of practice</span>
          </section>

          <section className="filter-dock">
            <div className="search-row">
              <label className="search-box">
                <Search size={18} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search projects, categories, or tags..."
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                    <X size={16} />
                  </button>
                )}
              </label>
              <span className="result-count">
                <strong>{filtered.length}</strong> results
              </span>
            </div>
            <div className="category-row">
              {(["All", ...CATEGORIES] as const).map((item) => {
                const count = item === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === item).length;
                return (
                  <button
                    type="button"
                    key={item}
                    className={category === item ? "active" : ""}
                    style={item !== "All" ? ({ "--chip": CATEGORY_COLORS[item] } as React.CSSProperties) : undefined}
                    onClick={() => {
                      setCategory(item);
                      toast(`${item} filter selected`);
                    }}
                  >
                    {item} <span>{count}</span>
                  </button>
                );
              })}
            </div>
            <div className="quick-tags">
              <span>Quick filter</span>
              {quickTags.map((item) => (
                <button
                  type="button"
                  className={tag === item ? "active" : ""}
                  onClick={() => setTag(tag === item ? "" : item)}
                  key={item}
                >
                  #{item}
                </button>
              ))}
            </div>
          </section>

          <div className="content-wrap">
            <section className="section-block">
              <div className="section-heading">
                <div>
                  <span>01 / Collection</span>
                  <h2>{unfiltered ? "All projects" : "Filtered projects"}</h2>
                </div>
                <p>{mainResults.length} curated builds across games, JavaScript apps, UI studios, landing pages, and layouts.</p>
              </div>
              {mainResults.length ? (
                <div className="projects-grid">
                  {mainResults.map((project) => (
                    <ProjectCard key={project.id} project={project} onPreview={setPreview} onOpen={openProject} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <Search size={28} />
                  <h3>No matching experiments</h3>
                  <p>Try a broader term or clear the active filters.</p>
                  <button type="button" onClick={reset}>
                    Reset filters
                  </button>
                </div>
              )}
            </section>
          </div>
        </main>
      )}

      {preview && <PreviewModal project={preview} onClose={() => setPreview(null)} />}

      {legalTab && (
        <LegalModal
          tab={legalTab}
          onSwitchTab={setLegalTab}
          onClearDemoData={() => {
            setLegalTab(null);
            toast("Local mini-app storage cleared");
          }}
          onClose={() => setLegalTab(null)}
        />
      )}

      <footer className="site-footer">
        <span>
          {SITE_CONFIG.owner} · {SITE_CONFIG.title}
        </span>
        <div>
          <button type="button" onClick={() => setLegalTab("privacy")}>
            Privacy Policy
          </button>
          <button type="button" onClick={() => setLegalTab("terms")}>
            Terms of Service
          </button>
        </div>
      </footer>

      <div className={`toast ${toastMessage ? "show" : ""}`}>
        <Check size={15} /> {toastMessage}
      </div>
    </div>
  );
}
