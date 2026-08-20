import {
  Activity,
  Blocks,
  Cloud,
  Code2,
  Container,
  GitBranch,
  Layout,
  ShieldCheck,
  Terminal,
  MapPin,
  Download,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Globe,
  Phone,
  GraduationCap,
  Award,
  BadgeCheck,
  Server,
} from "lucide-react";
import { useState } from "react";
import { Reveal, SectionHeading } from "./Reveal";
import { IconLink } from "./Navbar";
import {
  CERTIFICATIONS,
  CORE_TOOLS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "./data";
import profilephoto from "../public/linux_profile_photo.png";


const ICONS = {
  Cloud,
  GitBranch,
  Container,
  Blocks,
  Activity,
  Terminal,
  ShieldCheck,
  Code2,
  Layout,
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
  <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

  <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

  <div className="relative mx-auto max-w-6xl px-5">
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_420px]">

      {/* LEFT — Hero Content */}
      <div>
        <Reveal>
          <p className="mono-label">$ whoami</p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            {PROFILE.name}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-3 font-mono text-lg text-primary sm:text-xl">
            {PROFILE.title}
          </p>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {PROFILE.tagline}
          </p>
        </Reveal>

        <Reveal delay={280}>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={15} className="text-primary" />
            {PROFILE.location}
          </p>
        </Reveal>

        <Reveal delay={340}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="/resume.pdf"
              download
              className="glow-ring inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Download size={16} />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
            >
              Contact Me
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-8 flex items-center gap-2">
            <IconLink href={PROFILE.linkedin} label="LinkedIn">
              <Linkedin size={17} />
            </IconLink>

            <IconLink href={PROFILE.github} label="GitHub">
              <Github size={17} />
            </IconLink>

            <IconLink href={`mailto:${PROFILE.email}`} label="Email">
              <Mail size={17} />
            </IconLink>

            <IconLink href={PROFILE.portfolio} label="Portfolio">
              <Globe size={17} />
            </IconLink>
          </div>
        </Reveal>
      </div>

      {/* RIGHT — Profile Image */}
<Reveal delay={200}>
  <div className="relative mx-auto w-full max-w-[540px]">

    {/* Cyan glow behind image */}
    <div
      className="pointer-events-none absolute -inset-6 rounded-3xl bg-primary/20 blur-3xl"
      aria-hidden="true"
    />

    {/* Image container */}
    <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-background/40 shadow-2xl">

      <img
        src={profilephoto}
        alt="Suresh Bharathi - DevOps Engineer"
        className="h-[430px] w-full object-cover object-center"
      />

      {/* Bottom gradient */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background/80 to-transparent"
        aria-hidden="true"
      />
    </div>

    {/* DevOps badge */}
    <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-lg border border-primary/20 bg-background/80 px-3 py-2 font-mono text-xs text-primary backdrop-blur-md">
      <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
      DevOps Engineer
    </div>

  </div>
</Reveal>

    </div>
  </div>
</section>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading index="01 / about" title="Professional Summary" />
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="card-surface p-7">
          <p className="text-base leading-relaxed text-muted-foreground">{PROFILE.summary}</p>
        </Reveal>
        <Reveal delay={120} className="card-surface p-7">
          <p className="mono-label">focus areas</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {["CI/CD Automation", "Infrastructure as Code", "Monitoring & Observability", "Site Reliability Engineering"].map(
              (item) => (
                <li key={item} className="flex items-center gap-3">
                  <Server size={15} className="text-primary" />
                  {item}
                </li>
              ),
            )}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        index="02 / skills"
        title="Technical Skills"
        subtitle="Tooling across cloud platforms, automation, containers and observability."
      />
      <Reveal className="mb-8 flex flex-wrap gap-2">
        {CORE_TOOLS.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-mono text-xs text-primary"
          >
            {tool}
          </span>
        ))}
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, i) => {
          const Icon = ICONS[group.icon] || Cloud;
          return (
            <Reveal key={group.key} delay={i * 60} className="card-surface p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <Icon size={17} />
                </span>
                <h3 className="text-sm font-semibold tracking-tight">{group.label}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-secondary/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading index="03 / experience" title="Professional Experience" />
      <div className="relative ml-2 border-l border-border pl-8">
        {EXPERIENCE.map((job, i) => (
          <Reveal key={job.company} delay={i * 90} className="relative pb-10 last:pb-0">
            <span className="absolute -left-[41px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />
            <p className="font-mono text-xs text-primary">{job.period}</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight">{job.role}</h3>
            <p className="text-sm text-muted-foreground">
              {job.company} · {job.place}
            </p>
            <ul className="mt-4 space-y-2">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading index="04 / projects" title="Selected Projects" />
      <div className="grid gap-5 sm:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.name} delay={i * 80} className="card-surface group p-7">
            <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">
              {project.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function EducationAndCerts() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading index="05 / education" title="Education & Credentials" />
      <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="card-surface p-7">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/12 text-primary">
            <GraduationCap size={17} />
          </span>
          <h3 className="mt-4 text-base font-semibold tracking-tight">
            Bachelor of Engineering in Computer Science and Engineering
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Kamaraj College of Engineering and Technology
          </p>
          <p className="mt-1 font-mono text-xs text-primary">2022 – 2026 · CGPA 8.69 / 10</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 60} className="card-surface p-5">
              <span className="text-primary">
                {cert.type === "award" ? <Award size={16} /> : <BadgeCheck size={16} />}
              </span>
              <h4 className="mt-3 text-sm font-medium leading-snug">{cert.title}</h4>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">{cert.issuer}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        index="06 / contact"
        title="Get in Touch"
        subtitle="Open to DevOps, cloud and SRE opportunities."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="card-surface p-7">
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-primary" />
              <a href={`mailto:${PROFILE.email}`} className="hover:text-primary">
                {PROFILE.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-primary" />
              <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="hover:text-primary">
                {PROFILE.phone}
              </a>
            </li>
            <li className="flex items-center gap-3 text-muted-foreground">
              <MapPin size={16} className="text-primary" />
              {PROFILE.location}
            </li>
          </ul>
          <div className="mt-7 flex gap-2">
            <IconLink href={PROFILE.linkedin} label="LinkedIn">
              <Linkedin size={17} />
            </IconLink>
            <IconLink href={PROFILE.github} label="GitHub">
              <Github size={17} />
            </IconLink>
            <IconLink href={PROFILE.portfolio} label="Portfolio">
              <Globe size={17} />
            </IconLink>
          </div>
        </Reveal>

        <Reveal delay={120} className="card-surface p-7">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Field label="Name" name="name" type="text" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@example.com" />
            <div>
              <label htmlFor="message" className="mono-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about the role or project..."
                className="mt-2 w-full rounded-lg border border-border bg-background/60 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="glow-ring inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Send Message <ArrowRight size={15} />
            </button>
            {sent ? (
              <p className="font-mono text-xs text-primary">
                Opening your mail client — thanks for reaching out.
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, name, type, placeholder }) {
  return (
    <div>
      <label htmlFor={name} className="mono-label">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-border bg-background/60 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary"
      />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
        <div className="flex gap-2">
          <IconLink href={PROFILE.linkedin} label="LinkedIn">
            <Linkedin size={16} />
          </IconLink>
          <IconLink href={PROFILE.github} label="GitHub">
            <Github size={16} />
          </IconLink>
          <IconLink href={`mailto:${PROFILE.email}`} label="Email">
            <Mail size={16} />
          </IconLink>
        </div>
      </div>
    </footer>
  );
}
