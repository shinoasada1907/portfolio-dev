"use client";

import { useEffect } from "react";

const TAPE_ITEMS = [
  "C# / .NET",
  "SAP BUSINESS ONE",
  "SQL SERVER",
  "SAP HANA",
  "NEXT.JS",
  "SPRING BOOT",
  "POSTGRESQL",
  "TYPESCRIPT",
];

const STATS = [
  { value: "2+", label: "years experience" },
  { value: "7", label: "SAP B1 add-ons shipped" },
  { value: "10+", label: "factory apps maintained" },
  { value: "3", label: "database platforms" },
];

const PROJECTS = [
  {
    tag: "FULL-STACK",
    color: "bg-volt",
    title: "SMARTIS Portal",
    period: "12/2025 — present",
    desc: "Centralized internal web portal that streamlines business operations — core management modules for Employees, Projects, Clients and Project Licenses on a layered .NET backend.",
    stack: ["Next.js", "Tailwind CSS", ".NET Core 8", "EF", "SQL Server"],
  },
  {
    tag: "ERP / SAP",
    color: "bg-punch",
    title: "SAP B1 Add-on Suite",
    period: "08/2024 — present",
    desc: "Five enterprise add-ons built single-handedly from the ground up plus two enhanced — automating ERP workflows with the SAP B1 SDK (DI/UI API) on SQL Server and SAP HANA.",
    stack: ["C#", "WinForms", "SAP B1 SDK", "SQL Server", "SAP HANA"],
  },
  {
    tag: "FREELANCE",
    color: "bg-cobalt",
    title: "KhetQR",
    period: "02/2026 — 04/2026",
    desc: "QR-code scanning & management platform serving admin and client users — production defect fixes and new features delivered on a live codebase, in parallel with a full-time role.",
    stack: ["Laravel (PHP)", "PostgreSQL"],
  },
];

const EXPERIENCE = [
  {
    role: "Developer / Technical Consultant",
    company: "SMARTIS Solution Consulting",
    period: "08/2024 — PRESENT",
    color: "bg-punch",
    points: [
      "Built 5 SAP Business One add-ons from the ground up and enhanced 2 existing ones — automating enterprise ERP workflows.",
      "Translate client requirements into technical designs and system architectures for customized ERP solutions.",
      "Design UDT/UDF/UDO structures and optimize queries on SQL Server & SAP HANA.",
      "Own deployment, integration and post-implementation support directly with client IT teams.",
    ],
  },
  {
    role: "Developer — Digital Transformation",
    company: "Schneider Electric",
    period: "11/2023 — 05/2024",
    color: "bg-cobalt",
    points: [
      "Maintained and enhanced 10+ internal factory applications across multiple departments.",
      "Built web applications with ASP.NET Core MVC and SQL Server to automate internal processes.",
      "Partnered with business users to deliver digital-transformation solutions that cut manual processing time.",
    ],
  },
];

const SKILLS: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["C#", "Java", "SQL", "JavaScript / TypeScript", "Dart (Flutter)"],
  },
  {
    group: "Backend & ERP",
    items: [
      ".NET Core",
      ".NET Framework",
      "Spring Boot",
      "SAP B1 SDK (DI/UI API)",
      "Entity Framework",
    ],
  },
  {
    group: "Databases",
    items: ["SQL Server", "SAP HANA", "PostgreSQL"],
  },
  {
    group: "Frontend & Tools",
    items: ["Next.js", "Tailwind CSS", "Git (GitHub, GitLab)", "Azure DevOps"],
  },
];

function Tape({ reverse = false }: { reverse?: boolean }) {
  const row = TAPE_ITEMS.map((item, i) => (
    <span key={i} className="text-xl md:text-2xl">
      {item}
      <span className="text-punch px-4">✦</span>
    </span>
  ));
  return (
    <div className="tape bg-ink text-paper" aria-hidden="true">
      <div
        className="tape-track"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        <div className="flex shrink-0">{row}</div>
        <div className="flex shrink-0">{row}</div>
      </div>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="w-full">
      {/* ============ NAV ============ */}
      <nav className="flex items-center justify-between px-5 md:px-10 py-4 border-b-[3px] border-ink bg-paper sticky top-0 z-50">
        <span className="display text-2xl">
          TIEN<span className="text-punch">.</span>DEV
        </span>
        <div className="hidden md:flex gap-3">
          {["Work", "Experience", "Skills", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="sticker bg-paper px-3 py-1 text-xs brutal-hover"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="mailto:tien.ntt1907@gmail.com"
          className="btn-brutal bg-volt px-4 py-2 text-xs md:text-sm"
        >
          Hire me
        </a>
      </nav>

      {/* ============ HERO ============ */}
      <section className="relative px-5 md:px-10 pt-14 md:pt-20 pb-16 overflow-hidden">
        <p
          className="pop-in font-mono text-sm md:text-base mb-6"
          style={{ animationDelay: "0.05s" }}
        >
          {"// software engineer — thu duc, ho chi minh city"}
        </p>

        <h1 className="display text-[17vw] md:text-[9.5rem] leading-none">
          <span className="pop-in block" style={{ animationDelay: "0.15s" }}>
            NGUYEN
          </span>
          <span
            className="pop-in block outline-text"
            style={{ animationDelay: "0.3s" }}
          >
            THANH
          </span>
          <span className="pop-in block" style={{ animationDelay: "0.45s" }}>
            TIEN<span className="text-punch">_</span>
            <span className="blink text-punch">|</span>
          </span>
        </h1>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <span className="pop-in inline-block" style={{ animationDelay: "0.6s" }}>
            <span className="sticker wiggle inline-block bg-volt px-4 py-2 text-sm">
              ERP whisperer
            </span>
          </span>
          <span className="pop-in inline-block" style={{ animationDelay: "0.72s" }}>
            <span className="sticker bounce-slow inline-block bg-punch text-paper px-4 py-2 text-sm">
              C# → Java, why not both
            </span>
          </span>
          <span
            className="pop-in sticker bg-cobalt text-paper px-4 py-2 text-sm rotate-[-1deg]"
            style={{ animationDelay: "0.84s" }}
          >
            ships to production
          </span>
        </div>

        <p
          className="pop-in mt-10 max-w-xl text-base md:text-lg leading-relaxed"
          style={{ animationDelay: "0.95s" }}
        >
          2+ years turning messy business requirements into enterprise ERP
          add-ons and web apps that survive real users. Comfortable owning the
          whole ride — requirements, design, database, deployment, and the
          production support that follows.
        </p>
      </section>

      <Tape />

      {/* ============ STATS ============ */}
      <section className="px-5 md:px-10 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal brutal brutal-hover p-5 text-center"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="display text-5xl md:text-6xl">{stat.value}</div>
              <div className="font-mono text-xs mt-2 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section id="work" className="px-5 md:px-10 py-14">
        <h2 className="reveal display text-5xl md:text-7xl mb-10">
          SELECTED <span className="outline-text">WORK</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <article
              key={project.title}
              className="reveal brutal brutal-hover flex flex-col"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div
                className={`${project.color} ${
                  project.color === "bg-volt" ? "text-ink" : "text-paper"
                } border-b-[3px] border-ink px-5 py-3 flex items-center justify-between`}
              >
                <span className="font-mono font-semibold text-xs tracking-wider">
                  {project.tag}
                </span>
                <span className="font-mono text-xs">{project.period}</span>
              </div>
              <div className="p-5 flex flex-col gap-4 grow">
                <h3 className="display text-3xl">{project.title}</h3>
                <p className="text-sm leading-relaxed grow">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] border-2 border-ink px-2 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Tape reverse />

      {/* ============ EXPERIENCE ============ */}
      <section id="experience" className="px-5 md:px-10 py-14">
        <h2 className="reveal display text-5xl md:text-7xl mb-10">
          WHERE I<span className="text-punch">&apos;</span>VE{" "}
          <span className="outline-text">BEEN</span>
        </h2>
        <div className="flex flex-col gap-8">
          {EXPERIENCE.map((job, i) => (
            <article
              key={job.company}
              className="reveal brutal brutal-hover md:flex"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div
                className={`${job.color} text-paper md:w-72 shrink-0 border-b-[3px] md:border-b-0 md:border-r-[3px] border-ink p-5 flex flex-col justify-between gap-3`}
              >
                <div>
                  <h3 className="display text-2xl leading-tight">
                    {job.company}
                  </h3>
                  <p className="font-mono text-xs mt-2">{job.role}</p>
                </div>
                <span className="sticker bg-paper text-ink self-start px-3 py-1 text-xs rotate-[-2deg]">
                  {job.period}
                </span>
              </div>
              <ul className="p-5 flex flex-col gap-2.5 text-sm leading-relaxed">
                {job.points.map((point, j) => (
                  <li key={j} className="flex gap-2.5">
                    <span className="text-punch font-bold shrink-0">→</span>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ============ SKILLS ============ */}
      <section
        id="skills"
        className="border-y-[3px] border-ink bg-ink text-paper px-5 md:px-10 py-14"
      >
        <h2 className="reveal display text-5xl md:text-7xl mb-10">
          THE <span className="text-volt">TOOLBOX</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {SKILLS.map((group, i) => (
            <div
              key={group.group}
              className="reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <h3 className="font-mono text-punch text-sm uppercase tracking-widest mb-4">
                {"## "}
                {group.group}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="border-2 border-paper px-3 py-1.5 text-sm font-mono transition-colors duration-150 hover:bg-volt hover:text-ink hover:border-volt cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="reveal font-mono text-xs mt-10 opacity-70">
          B.Sc. Information Technology — University of Transport and
          Communications, HCMC Campus (2019 — 2023)
        </p>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="px-5 md:px-10 py-16 md:py-24">
        <p className="reveal font-mono text-sm mb-4">
          {"// got a project? a job? a wild idea?"}
        </p>
        <a
          href="mailto:tien.ntt1907@gmail.com"
          className="reveal display block text-[7.5vw] md:text-6xl lg:text-7xl break-all hover:text-punch transition-colors duration-150"
        >
          TIEN.NTT1907
          <span className="outline-text">@GMAIL.COM</span>
        </a>
        <div className="reveal mt-10 flex flex-wrap gap-4">
          <a
            href="https://www.linkedin.com/in/pinopino1907"
            target="_blank"
            rel="noreferrer"
            className="btn-brutal bg-cobalt text-paper px-5 py-3 text-sm"
          >
            LinkedIn ↗
          </a>
          <a
            href="tel:0373817499"
            className="btn-brutal bg-volt px-5 py-3 text-sm"
          >
            0373 817 499
          </a>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t-[3px] border-ink px-5 md:px-10 py-5 flex flex-wrap justify-between gap-3 font-mono text-xs">
        <span>© 2026 Nguyen Thanh Tien</span>
        <span>
          built with next.js + tailwind — no template harmed
          <span className="text-punch"> ✦</span>
        </span>
      </footer>
    </main>
  );
}
