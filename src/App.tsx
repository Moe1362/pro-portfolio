import {useCallback, useRef, useState} from 'react';
import {about, bio, education, experiences, faces, nav, person, projects, skills, social, stack} from './content';
import {FaceCanvas, type Mood} from './face/FaceCanvas';
import {useFitHeadline, useTheme} from './hooks';

const DISC = '#2f4bf0';
const pad = 'px-[clamp(16px,2.4vw,36px)]';

function Header({dark, onToggle}: {dark: boolean; onToggle: () => void}) {
  return (
    <header className={`relative z-40 flex items-center justify-between gap-4 ${pad} pt-[clamp(14px,2.4vh,24px)]`}>
      <a href="#" className="flex items-center gap-2.5 font-display text-[15px] font-bold tracking-[-0.01em]">
        <span className="relative size-8 overflow-hidden rounded-full bg-disc">
          <img src={faces.base.src} alt="" className="absolute top-[-2%] left-[-30%] w-[160%] max-w-none" />
        </span>
        <span className="hidden sm:inline">{person.handle}</span>
      </a>
      <nav aria-label="Main" className="flex items-center gap-1.5">
        {nav.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            className={`rounded-full px-3.5 py-2 text-ui font-semibold uppercase transition-colors ${
              i === 0 ? 'bg-ink text-page' : 'hover:bg-line'
            } ${i === 2 ? 'hidden sm:inline-block' : ''}`}
          >
            {l.label}
          </a>
        ))}
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={dark}
          aria-label="Dark mode"
          className="ml-2 flex h-7 w-12 items-center rounded-full bg-sun p-1"
        >
          <span
            className={`size-5 rounded-full bg-ink transition-transform duration-300 ${dark ? 'translate-x-5' : ''}`}
          />
        </button>
      </nav>
    </header>
  );
}

/** Where the original template had a newsletter pill: the two things a recruiter wants. */
function Reach() {
  return (
    <div className="w-full max-w-[380px]">
      <p className="mb-2.5 block text-micro font-medium uppercase text-mute">{person.location}</p>
      <div className="flex h-11 gap-1.5">
        <a
          href={`mailto:${person.email}`}
          className="flex flex-1 items-center justify-center whitespace-nowrap rounded-full bg-disc px-5 text-ui font-semibold uppercase text-white transition-transform active:scale-95"
        >
          Email me →
        </a>
        <a
          href={person.resume}
          download
          className="flex items-center rounded-full border border-line bg-field px-5 text-ui font-semibold uppercase transition-colors hover:border-ink"
        >
          Résumé ↓
        </a>
      </div>
    </div>
  );
}

function MoodMeter({mood}: {mood: Mood}) {
  const p = mood.patience;
  return (
    <div className="w-full max-w-[380px] space-y-3" aria-live="polite">
      <div className="flex items-baseline justify-between text-micro uppercase">
        <span className="text-mute">Current mood</span>
        <span className="font-display text-[15px] font-bold tracking-[-0.01em] normal-case">{faces[mood.face].mood}</span>
      </div>
      <div>
        <div className="mb-1.5 flex justify-between text-micro uppercase text-mute">
          <span>Patience</span>
          <span className="tabular-nums">{p}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full transition-[width] duration-150"
            style={{width: `${p}%`, background: `color-mix(in oklab, var(--disc) ${p}%, #e8412c)`}}
          />
        </div>
      </div>
    </div>
  );
}

function Section({id, title, children}: {id: string; title: string; children: React.ReactNode}) {
  return (
    <section id={id} className={`scroll-mt-6 border-t border-line ${pad} py-[clamp(48px,9vh,112px)]`}>
      <h2 className="section-title mb-[clamp(28px,5vh,56px)]">
        <span className="marker">{title}</span>
      </h2>
      {children}
    </section>
  );
}

function Resume() {
  return (
    <>
      <Section id="about" title="About">
        <div className="grid gap-6 text-lede md:grid-cols-2 md:gap-12">
          {about.map((p, i) => (
            <p key={i} className={i === 0 ? '' : 'text-mute'}>
              {p}
            </p>
          ))}
        </div>
      </Section>

      <Section id="work" title="Projects">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.name}>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-[28px] border border-line bg-field"
              >
                <div className="aspect-[4/3] overflow-hidden bg-disc">
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-end justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-display text-[22px] font-black tracking-[-0.02em]">{p.name}</h3>
                    <p className="mt-1 text-[14px] text-mute">{p.description}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-ink px-3.5 py-2 text-ui font-semibold uppercase text-page">
                    GitHub ↗
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="divide-y divide-line">
          {experiences.map((x) => (
            <li key={x.years} className="grid gap-3 py-7 md:grid-cols-[260px_1fr] md:gap-10">
              <div className="text-micro font-medium uppercase text-mute">
                <p>{x.years}</p>
                <p className="mt-1.5">{x.location}</p>
              </div>
              <div>
                <h3 className="font-display text-[clamp(20px,1.8vw,26px)] font-black tracking-[-0.02em]">
                  {x.title} <span className="text-disc">· {x.company}</span>
                </h3>
                <ul className="mt-3 max-w-[78ch] list-disc space-y-1.5 pl-5 text-lede text-mute marker:text-sun">
                  {x.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => (
            <div key={s.category}>
              <h3 className="mb-3 text-micro font-medium uppercase text-mute">{s.category}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full border border-line bg-field px-3 py-1.5 text-[13px]">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <ul className="divide-y divide-line">
          {education.map((e) => (
            <li key={e.title} className="grid gap-2 py-6 md:grid-cols-[260px_1fr] md:gap-10">
              <p className="text-micro font-medium uppercase text-mute">{e.years}</p>
              <div>
                <h3 className="font-display text-[clamp(20px,1.8vw,26px)] font-black tracking-[-0.02em]">{e.title}</h3>
                <p className="mt-1 text-lede text-mute">
                  {e.school} · {e.location}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <section id="contact" className={`scroll-mt-6 border-t border-line ${pad} py-[clamp(56px,11vh,140px)] text-center`}>
        <h2 className="section-title">
          Let’s build <span className="marker">something</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[52ch] text-lede text-mute">
          I’m excited to collaborate on projects that push boundaries and create meaningful impact.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <a
            href={`mailto:${person.email}`}
            className="rounded-full bg-disc px-6 py-3.5 text-ui font-semibold uppercase text-white transition-transform active:scale-95"
          >
            {person.email}
          </a>
          <a href={`tel:${person.phone.replace(/\D/g, '')}`} className="rounded-full border border-line bg-field px-6 py-3.5 text-ui font-semibold uppercase">
            {person.phone}
          </a>
        </div>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
          {social.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full px-3.5 py-2 text-ui font-semibold uppercase hover:bg-line">
                {s.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-12 text-micro uppercase text-mute">
          © {new Date().getFullYear()} {person.fullName}
        </p>
      </section>
    </>
  );
}

export default function App() {
  const [dark, toggle] = useTheme();
  const title = useFitHeadline<HTMLHeadingElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<Mood>({face: 'base', patience: 100, pulls: 0});
  const onMood = useCallback((m: Mood) => setMood(m), []);

  return (
    <div className="bg-page text-ink">
      <div className="flex min-h-[100svh] flex-col">
        <Header dark={dark} onToggle={toggle} />

        <main className={`relative isolate flex flex-1 flex-col ${pad} pt-[clamp(20px,5vh,56px)] text-center`}>
          <h1 ref={title} className="headline relative z-0 inline-block self-center text-[15vw] md:whitespace-nowrap">
            <span className="block md:inline">Hey, I’m </span>
            <span className="marker">{person.name}</span>
          </h1>

          <div className="relative grid flex-1 grid-cols-1 items-end gap-x-8 gap-y-8 text-left md:grid-cols-[1fr_auto_1fr]">
            <div ref={stageRef} className="stage relative mx-auto aspect-square md:self-start w-[min(100vw,580px)] md:order-2 md:w-[min(46vw,78svh)]">
              <p
                className={`hint absolute top-[24%] right-[-2%] rotate-6 font-serif text-[clamp(17px,1.5vw,22px)] italic md:right-[-8%] ${
                  mood.pulls ? 'translate-y-2 opacity-0' : ''
                }`}
              >
                pull my face
                <svg viewBox="0 0 60 40" className="ml-6 block h-8 w-12 -scale-x-100" fill="none" aria-hidden>
                  <path d="M4 4c18 2 34 12 44 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M40 31l8 4 1-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
            </div>

            <div className="relative z-10 max-w-[380px] space-y-3 pb-[clamp(20px,5vh,48px)] text-lede md:order-1">
              <p className="text-micro font-medium uppercase text-mute">{person.role}</p>
              {bio.map((b, i) => (
                <p key={i} className={i === 0 ? 'font-display text-[1.25em] font-bold tracking-[-0.015em]' : 'text-mute'}>
                  {b}
                </p>
              ))}
            </div>

            <div className="relative z-10 flex flex-col gap-7 pb-[clamp(20px,5vh,48px)] md:order-3 md:items-end">
              <MoodMeter mood={mood} />
              <Reach />
            </div>
          </div>

          <FaceCanvas stageRef={stageRef} discColor={DISC} onMood={onMood} />
        </main>

        <div className={`relative z-10 border-t border-line ${pad} py-5`}>
          <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-mute">
            <li className="text-micro font-medium uppercase">Daily stack</li>
            {stack.map((p) => (
              <li key={p.name} className={`text-wordmark ${p.font}`}>
                {p.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Resume />
    </div>
  );
}
