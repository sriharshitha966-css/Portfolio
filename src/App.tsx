import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, ExternalLink, FolderGit2, GraduationCap, Award, Sun, Moon, Code2, Database, Globe } from "lucide-react";
import { useEffect, useState } from "react";

/*
  Sri Harshitha Purighalla — Modern, responsive, single‑file React portfolio
  ————————————————————————————————————————————————————————————————
  ✅ Fully static, no backend
  ✅ Projects come from a single data object below (easy to add more)
  ✅ Tailwind-friendly classes (works great in Vite + Tailwind)
  ✅ Framer Motion micro‑animations
  ✅ Light/Dark toggle (prefers-color-scheme aware)

  ⚙️ How to use (quick):
  1) Create a Vite app (React + TS recommended):
     npm create vite@latest my-portfolio -- --template react
     cd my-portfolio && npm i && npm i framer-motion lucide-react
     # If using Tailwind, follow Tailwind's Vite setup guide (optional but recommended)
  2) Replace App.jsx/tsx with this file's default export OR import <PortfolioApp/> into App.
  3) Edit the `portfolio` data object below to add projects or change details.

  📦 Optional nice-to-haves:
  - TailwindCSS for the exact visuals shown (this file uses utility classes anyway).
  - You can move `portfolio` into `src/data/portfolio.ts` and import it here to keep
    the component clean as your project list grows.
*/

// ————————————————————————————————————————————————————————————————
// 1) Single source of truth for content (edit here to update the site)
// ————————————————————————————————————————————————————————————————
const portfolio = {
  name: "Sri Harshitha Purighalla",
  role: "BCA (CS & IT) Student",
  objective:
    "To secure a graduate level position in a reputable organization to expand my learning, knowledge, and test my technical and soft skills.",
  location: "Tallapudi, Andhra Pradesh",
  email: "sriharshitha966@gmail.com",
  phone: "+91 94908 51594",
  links: {
    linkedin: "https://www.linkedin.com/in/purighalla-sai-sri-harshitha/",
    github: "https://github.com/yourhandle", // (optional)
  },
  skills: [
    { group: "Programming Languages", icon: <Code2 className="w-4 h-4" />, items: ["C", "Python", "Java"] },
    { group: "Web Technologies", icon: <Globe className="w-4 h-4" />, items: ["HTML", "CSS", "JavaScript"] },
    { group: "DBMS", icon: <Database className="w-4 h-4" />, items: ["MySQL"] },
    { group: "Office Suites / Tools", icon: <Code2 className="w-4 h-4" />, items: ["MS Word", "MS Excel", "Visual Studio Code"] },
  ],
  education: [
    {
      school: "Vignan's Foundation for Science, Technology & Research (VFSTR), Vadlamudi, Guntur",
      program: "Bachelor of Computer Applications — CS & IT",
      years: "2023 – 2026",
    },
    {
      school: "Board of Intermediate Education, Andhra Pradesh (Narayana Junior College, Rajahmundry)",
      program: "Higher Secondary Education (Intermediate)",
      years: "2020 – 2022",
    },
    {
      school: "Board of Secondary Education (MONTESSORI High School, Tallapudi)",
      program: "Secondary School Certificate",
      years: "2019",
    },
  ],
  certifications: [
    { name: "Frontend Development", org: "GeeksforGeeks" },
    { name: "Introduction to Python", org: "GeeksforGeeks" },
    { name: "Introduction to SQL", org: "GeeksforGeeks" },
    { name: "Cloud Computing Basics", org: "Coursera" },
    { name: "AI for Everyone", org: "Coursera" },
  ],
  // 🎯 Projects — Add, remove, or reorder items in this array.
  //    Each project supports title, description, tech tags, and links.
  projects: [
    {
      title: "Personal Portfolio (this site)",
      description:
        "A modern, responsive portfolio built in React with motion effects and an easily extensible data model for projects.",
      tags: ["React", "Framer Motion", "Tailwind"],
      links: [{ label: "Live", href: "#" }],
    },
    // Add new projects by pushing more objects like this:
    // {
    //   title: "Project Name",
    //   description: "One or two lines describing what you built and why it matters.",
    //   tags: ["Tech1", "Tech2"],
    //   links: [
    //     { label: "Live", href: "https://..." },
    //     { label: "Repo", href: "https://github.com/..." },
    //   ],
    // },
  ],
};

// ————————————————————————————————————————————————————————————————
// 2) Helpers
// ————————————————————————————————————————————————————————————————
const Section: React.FC<React.PropsWithChildren<{ id?: string; title: string }>> = ({ id, title, children }) => (
  <section id={id} className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6"><span className="bg-gradient-to-r from-fuchsia-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">{title}</span></h2>
    {children}
  </section>
);

const Card: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ className = "", children }) => (
  <div className={`rounded-2xl border border-zinc-200/70 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/60 shadow-sm backdrop-blur ${className}`}>{children}</div>
);

const Tag: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-zinc-200/60 dark:border-zinc-800 px-2.5 py-1 text-xs leading-5">{children}</span>
);

const LinkChip: React.FC<{ href: string; label: string }> = ({ href, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="group inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs transition hover:-translate-y-0.5 border-zinc-200/60 dark:border-zinc-800"
  >
    <ExternalLink className="w-3.5 h-3.5" /> {label}
  </a>
);

// ————————————————————————————————————————————————————————————————
// 3) Theme toggle (light ↔ dark)
// ————————————————————————————————————————————————————————————————
function useTheme() {
  const getInitial = () => {
    if (typeof window === "undefined") return "light";
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const [theme, setTheme] = useState(getInitial);

  useEffect(() => {
    if (typeof document === "undefined") return;
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggle = () => setTheme(t => (t === "dark" ? "light" : "dark"));
  return { theme, toggle } as const;
}

// ————————————————————————————————————————————————————————————————
// 4) Main App Component
// ————————————————————————————————————————————————————————————————
export default function PortfolioApp() {
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-dvh bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-black text-zinc-900 dark:text-zinc-100">
      {/* Header / Hero */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/60 dark:bg-black/40 border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight">{portfolio.name}</a>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#about" className="opacity-80 hover:opacity-100">About</a>
            <a href="#skills" className="opacity-80 hover:opacity-100">Skills</a>
            <a href="#education" className="opacity-80 hover:opacity-100">Education</a>
            <a href="#certs" className="opacity-80 hover:opacity-100">Certifications</a>
            <a href="#projects" className="opacity-80 hover:opacity-100">Projects</a>
            <a href="#contact" className="opacity-80 hover:opacity-100">Contact</a>
          </nav>
          <button
            onClick={toggle}
            className="inline-flex items-center justify-center rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 h-9 w-9"
            aria-label="Toggle theme" title={theme === "dark" ? "Switch to light" : "Switch to dark"} >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <div id="top" className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight"><span className="bg-gradient-to-r from-fuchsia-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">{portfolio.name}</span></h1>
          <p className="mt-3 text-lg sm:text-xl opacity-80">{portfolio.role}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" /> {portfolio.location}</span>
            <a href={`mailto:${portfolio.email}`} className="inline-flex items-center gap-1 hover:underline"><Mail className="w-4 h-4" /> {portfolio.email}</a>
            <a href={`tel:${portfolio.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1 hover:underline"><Phone className="w-4 h-4" /> {portfolio.phone}</a>
            {portfolio.links.linkedin && (
              <a href={portfolio.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* About */}
      <Section id="about" title="Career Objective">
        <Card className="p-5 sm:p-7">
          <p className="leading-7 text-zinc-700 dark:text-zinc-300">{portfolio.objective}</p>
        </Card>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {portfolio.skills.map((group, i) => (
            <Card key={i} className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200/70 dark:border-zinc-800/80">
                  {group.icon}
                </div>
                <h3 className="font-medium">{group.group}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((s, idx) => (
                  <Tag key={idx}>{s}</Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education" title="Education">
        <div className="grid gap-4">
          {portfolio.education.map((e, i) => (
            <Card key={i} className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-5 h-5 mt-0.5" />
                    <div>
                      <h3 className="font-semibold leading-tight">{e.school}</h3>
                      <p className="opacity-80 text-sm mt-1">{e.program}</p>
                    </div>
                  </div>
                </div>
                <div className="opacity-70 text-sm whitespace-nowrap">{e.years}</div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Certifications */}
      <Section id="certs" title="Certifications">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {portfolio.certifications.map((c, i) => (
            <Card key={i} className="p-5">
              <div className="flex items-start gap-2">
                <Award className="w-5 h-5 mt-0.5" />
                <div>
                  <h3 className="font-medium leading-tight">{c.name}</h3>
                  <p className="opacity-70 text-sm">{c.org}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects">
        {portfolio.projects.length === 0 ? (
          <Card className="p-6 text-sm opacity-80">
            <p>No projects yet. Add some in the <code>portfolio.projects</code> array.</p>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolio.projects.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.04 }}>
                <Card className="p-5 h-full flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <FolderGit2 className="w-5 h-5" />
                    <h3 className="font-semibold leading-tight">{p.title}</h3>
                  </div>
                  <p className="text-sm opacity-80 mb-4">{p.description}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-2">
                    {p.tags?.map((t: string, idx: number) => (
                      <Tag key={idx}>{t}</Tag>
                    ))}
                  </div>
                  {p.links?.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.links.map((l: any, idx: number) => (
                        <LinkChip key={idx} href={l.href} label={l.label} />
                      ))}
                    </div>
                  ) : null}
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <Card className="p-6">
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <div className="space-y-2">
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" /><a className="hover:underline" href={`mailto:${portfolio.email}`}>{portfolio.email}</a></div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /><a className="hover:underline" href={`tel:${portfolio.phone.replace(/\s/g, "")}`}>{portfolio.phone}</a></div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" />{portfolio.location}</div>
              {portfolio.links.linkedin && (
                <div className="flex items-center gap-2"><Linkedin className="w-4 h-4" /><a className="hover:underline" href={portfolio.links.linkedin} target="_blank" rel="noreferrer">LinkedIn Profile</a></div>
              )}
            </div>
            <div className="text-sm opacity-80">
              <p>
                Prefer a direct email? I usually reply within 24–48 hours. You can also reach me on LinkedIn.
              </p>
            </div>
          </div>
        </Card>
      </Section>

      {/* Footer */}
      <footer className="py-10 text-center opacity-70 text-sm">
        © {new Date().getFullYear()} {portfolio.name}. All rights reserved.
      </footer>
    </div>
  );
}
