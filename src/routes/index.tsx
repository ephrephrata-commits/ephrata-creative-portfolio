import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import portrait from "@/assets/ephrata-portrait.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ephrata Chanyalew Demissie — Front-End Developer & Event Organizer" },
      { name: "description", content: "Portfolio of Ephrata Chanyalew Demissie: Software Engineering student at Bahir Dar University, front-end developer, content creator and co-founder of WA Events." },
      { property: "og:title", content: "Ephrata Chanyalew Demissie — Portfolio" },
      { property: "og:description", content: "A creative mind. A digital vision. A future built with purpose." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = ["Home", "About", "Experience", "Projects", "Services", "Skills", "Contact"];
const LINKS = {
  email: "mailto:ephrephrata@gmail.com",
  tiktok: "https://www.tiktok.com/@ephratachane",
  linkedin: "https://www.linkedin.com/in/ephrata-chane-773b5b353",
  github: "https://github.com/ephrephrata-commits",
};

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-4 font-sans text-xs uppercase tracking-[0.3em] text-rose">
      <span>{n}</span>
      <span className="h-px w-10 bg-rose" />
      <span>{children}</span>
    </p>
  );
}

function Index() {
  useReveal();
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-background font-sans font-light text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-serif text-2xl italic text-cocoa">Ephrata<span className="text-rose">.</span></a>
          <nav className="hidden gap-8 lg:flex">
            {NAV.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="text-xs uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-rose">{n}</a>
            ))}
          </nav>
          <a href="#contact" className="hidden rounded-full bg-primary px-5 py-2 text-xs uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-rose lg:inline-block">Let's talk</a>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex flex-col gap-1.5 lg:hidden">
            <span className="h-px w-6 bg-foreground" /><span className="h-px w-6 bg-foreground" />
          </button>
        </div>
        {open && (
          <nav className="flex flex-col gap-4 border-t border-border bg-background px-6 py-6 lg:hidden">
            {NAV.map((n) => (
              <a key={n} onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`} className="font-serif text-2xl text-cocoa">{n}</a>
            ))}
          </nav>
        )}
      </header>

      {/* Home */}
      <section id="home" className="relative overflow-hidden bg-blush/40 pt-28">
        <div className="mx-auto grid max-w-7xl items-end gap-10 px-6 pb-16 lg:grid-cols-[1fr_1.1fr] lg:pb-24">
          <div className="animate-rise relative mx-auto w-full max-w-sm sm:max-w-md lg:mx-0 lg:max-w-[34rem]">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-t-full border border-rose" />
            <img src={portrait.url} alt="Portrait of Ephrata Chanyalew Demissie" fetchPriority="high" width={600} height={800} className="relative aspect-[3/4] w-full rounded-t-full object-cover object-top shadow-2xl" />
            <div className="absolute -bottom-6 -right-2 rounded-full bg-primary px-6 py-4 text-center text-primary-foreground shadow-lg">
              <p className="font-serif text-3xl leading-none">3</p>
              <p className="text-[10px] uppercase tracking-[0.2em]">Events organized</p>
            </div>
          </div>
          <div className="animate-rise lg:pb-10" style={{ animationDelay: "0.2s" }}>
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-rose">Front-end developer · Content creator · Event organizer</p>
            <h1 className="font-serif text-6xl font-medium leading-[0.95] text-cocoa sm:text-7xl xl:text-8xl">
              Ephrata<br /><em className="font-normal text-rose">Chanyalew</em><br />Demissie
            </h1>
            <p className="mt-8 max-w-md font-serif text-2xl italic leading-snug text-foreground/80">
              A creative mind. A digital vision. A future built with purpose.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="rounded-full bg-primary px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-rose">View my work</a>
              <a href="#contact" className="rounded-full border border-primary px-8 py-3.5 text-xs uppercase tracking-[0.2em] text-primary transition hover:bg-primary hover:text-primary-foreground">Contact me</a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="reveal">
            <Label n="01">About</Label>
            <h2 className="font-serif text-5xl leading-tight text-cocoa md:text-6xl">Where code meets <em className="text-rose">community.</em></h2>
          </div>
          <div className="reveal grid gap-10 sm:grid-cols-2">
            {[
              ["Who I am", "I'm a third-year Software Engineering student at Bahir Dar University, learning to build clean, thoughtful websites as an aspiring front-end developer."],
              ["What drives me", "I love bringing people together — through the events I organize, the content I create, and the digital experiences I'm learning to design."],
              ["My journey", "As co-founder of WA Events, I've helped organize three successful events and earned an Event Organizing Certificate along the way."],
              ["Where I'm going", "I'm growing my front-end skills one project at a time, aiming to blend creativity, purpose and technology in everything I build."],
            ].map(([t, d], i) => (
              <div key={t} className="border-t border-border pt-6">
                <p className="text-xs text-rose">0{i + 1}</p>
                <h3 className="mt-2 font-serif text-2xl text-cocoa">{t}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-primary py-24 text-primary-foreground lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-6 text-xs uppercase tracking-[0.3em] text-blush">02 — Experience</p>
              <h2 className="font-serif text-5xl md:text-6xl">Built through <em className="text-blush">experience.</em></h2>
            </div>
            <p className="max-w-sm text-primary-foreground/70">Real roles, real events — the foundation I'm building my career on.</p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-sm bg-primary-foreground/15 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Co-Founder", "WA Events", "Co-founded an events initiative and helped plan, promote and run student and community events."],
              ["03", "Successful events", "Three events organized from idea to execution, including Project X and a Karaoke Night."],
              ["Creator", "Content creation", "Creating and sharing content on TikTok as @ephratachane, building an engaged audience."],
              ["Certified", "Event Organizing Certificate", "Formal training in event planning, coordination and guest experience."],
            ].map(([big, t, d]) => (
              <div key={t} className="reveal bg-primary p-8 transition-colors hover:bg-rose/20">
                <p className="font-serif text-5xl italic text-blush">{big}</p>
                <h3 className="mt-6 text-sm uppercase tracking-[0.2em]">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="reveal mb-14">
          <Label n="03">Projects</Label>
          <h2 className="font-serif text-5xl text-cocoa md:text-6xl">Selected <em className="text-rose">work.</em></h2>
        </div>
        <div className="space-y-6">
          {[
            ["Project X", "Event · WA Events", "A crime investigation experience for university students — participants worked in teams to follow clues, question suspects and solve the case."],
            ["Karaoke Event", "Event · WA Events", "A lively karaoke night that gave students a fun, welcoming space to perform, connect and unwind together."],
            ["Let's Bring the Old Bahir Dar Back", "Community initiative", "A youth community initiative collaborating with local cafes, hotels and restaurants to revive the warmth and spirit of old Bahir Dar."],
          ].map(([t, tag, d], i) => (
            <article key={t} className="reveal group grid gap-6 border-t border-border py-10 md:grid-cols-[80px_1fr_1.2fr] md:items-start">
              <p className="font-serif text-4xl italic text-rose">0{i + 1}</p>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{tag}</p>
                <h3 className="mt-2 font-serif text-3xl text-cocoa transition-colors group-hover:text-rose md:text-4xl">{t}</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">{d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-blush/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="reveal mb-14 text-center">
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-rose">04 — Services</p>
            <h2 className="font-serif text-5xl text-cocoa md:text-6xl">How I can <em className="text-rose">help.</em></h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="reveal rounded-sm bg-primary p-10 text-primary-foreground lg:row-span-2">
              <p className="text-xs uppercase tracking-[0.25em] text-blush">Primary service</p>
              <h3 className="mt-4 font-serif text-4xl">Front-End Web Development</h3>
              <p className="mt-6 leading-relaxed text-primary-foreground/75">Clean, responsive websites built with HTML, CSS and JavaScript — ideal for personal brands, small businesses, student projects and event pages.</p>
              <a href="#contact" className="mt-10 inline-block rounded-full bg-blush px-7 py-3 text-xs uppercase tracking-[0.2em] text-cocoa transition hover:bg-card">Start a project</a>
            </div>
            {[
              ["Web Design", "Simple, elegant layouts that look good on every screen."],
              ["Content Creation", "Short-form content that tells your story and connects."],
              ["Event Organizing", "Planning and coordination for student and community events."],
              ["Social Media Support", "Helping events and brands show up with consistent content."],
            ].map(([t, d]) => (
              <div key={t} className="reveal rounded-sm border border-border bg-card p-8 transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="font-serif text-2xl text-cocoa">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <Label n="05">Skills</Label>
            <h2 className="font-serif text-5xl text-cocoa md:text-6xl">Always <em className="text-rose">learning.</em></h2>
            <p className="mt-6 max-w-md text-muted-foreground">A growing toolkit — technical skills I'm actively developing alongside people skills sharpened through organizing events.</p>
          </div>
          <div className="reveal space-y-10">
            {[
              ["Technical", ["HTML", "CSS", "JavaScript", "Web Design", "UI/UX"]],
              ["Creative & people", ["Content Creation", "Event Management", "Communication", "Leadership", "Teamwork"]],
            ].map(([t, list]) => (
              <div key={t as string}>
                <h3 className="mb-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">{t}</h3>
                <div className="flex flex-wrap gap-3">
                  {(list as string[]).map((s) => (
                    <span key={s} className="rounded-full border border-rose/50 px-5 py-2 font-serif text-lg text-cocoa transition hover:bg-rose hover:text-accent-foreground">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-primary px-6 py-24 text-center text-primary-foreground lg:py-32">
        <div className="reveal mx-auto max-w-3xl">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-blush">06 — Contact</p>
          <h2 className="font-serif text-5xl md:text-7xl">Let's bring ideas <em className="text-blush">to life.</em></h2>
          <a href={LINKS.email} className="mt-10 inline-block break-all font-serif text-2xl italic underline decoration-blush underline-offset-8 transition hover:text-blush md:text-3xl">ephrephrata@gmail.com</a>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {[["TikTok", LINKS.tiktok], ["LinkedIn", LINKS.linkedin], ["GitHub", LINKS.github]].map(([n, h]) => (
              <a key={n} href={h} target="_blank" rel="noreferrer" className="rounded-full border border-primary-foreground/30 px-7 py-3 text-xs uppercase tracking-[0.2em] transition hover:border-blush hover:bg-blush hover:text-cocoa">{n}</a>
            ))}
          </div>
        </div>
        <p className="mt-24 text-xs tracking-[0.2em] text-primary-foreground/50">© {new Date().getFullYear()} EPHRATA CHANYALEW DEMISSIE · BAHIR DAR</p>
      </section>
    </div>
  );
}
