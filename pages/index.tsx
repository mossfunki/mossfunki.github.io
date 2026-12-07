import Head from 'next/head';
import BulletText from '@/components/BulletText';
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '@/components/Icons';
import ProjectArt from '@/components/ProjectArt';
import Schedule from '@/components/Schedule';
import { credentials, experience, profile, projects, techGroups } from '@/lib/data';

/** Square marks where a row's bottom edge meets the frame, like a drawing sheet. */
function Ticks() {
  return (
    <>
      <span aria-hidden="true" className="tick -bottom-[5px] -left-[5px]" />
      <span aria-hidden="true" className="tick -bottom-[5px] -right-[5px]" />
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-medium text-mist">{children}</p>;
}

const MONOGRAM: Record<string, string> = {
  'LMI Aerospace': 'LMI',
  'mLab Supply': 'mL',
  Ix: 'Ix',
  IRAR: 'IR',
};

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${profile.name} | Supply Chain Data Analyst`}</title>
        <meta name="description" content={profile.subhead} />
        <meta name="theme-color" content="#0B1118" />
        <style>{`html{background:#0B1118}`}</style>
      </Head>

      <div className="sheet on-band min-h-screen overflow-x-clip text-frost">
        <nav className="sticky top-0 z-30 border-b border-hair bg-night/80 backdrop-blur-md">
          <div className="relative mx-auto flex h-14 max-w-[75rem] items-center justify-between border-x border-hair px-4 md:px-6">
            <div className="hidden md:block">
              <div className="seg">
                <a href="#story">Story</a>
                <a href="#experience">Experience</a>
                <a href="#projects">Projects</a>
              </div>
            </div>
            <span className="font-medium md:absolute md:left-1/2 md:-translate-x-1/2">{profile.name}</span>
            <a className="btn btn-light btn-sm" href={`mailto:${profile.email}`}>
              <MailIcon />
              Email Me
            </a>
          </div>
        </nav>

        <main className="mx-auto max-w-[75rem] border-x border-hair">
          {/* Hero */}
          <section className="relative overflow-hidden border-b border-hair">
            <div aria-hidden="true" className="glow pointer-events-none absolute inset-x-0 top-0 h-[26rem]" />
            <div className="relative px-6 pb-14 pt-28 md:px-8 md:pt-44">
              <p className="reveal text-center text-mist">{profile.headline}, Auburn, Washington</p>
              <h1
                className="reveal mx-auto mt-5 max-w-[56rem] text-balance text-center text-[2.5rem] font-medium leading-[1.04] tracking-[-0.045em] md:text-[3.75rem] lg:text-[4.5rem]"
                style={{ animationDelay: '120ms' }}
              >
                {profile.statement}
              </h1>
              <div className="reveal mt-10 flex flex-wrap justify-center gap-3" style={{ animationDelay: '260ms' }}>
                <a className="btn btn-primer" href={`mailto:${profile.email}`}>
                  <MailIcon />
                  Email Me
                </a>
                <a className="btn btn-light" href={profile.resumeHref} download>
                  <DownloadIcon />
                  Download Résumé
                </a>
                <a className="btn btn-ghost" href={profile.linkedinUrl}>
                  <LinkedInIcon />
                  LinkedIn
                </a>
                <a className="btn btn-ghost" href={profile.githubUrl}>
                  <GitHubIcon />
                  GitHub
                </a>
              </div>
            </div>
            <dl className="relative grid border-t border-hair sm:grid-cols-3">
              {profile.facts.map((f, i) => (
                <div key={f.label} className={`px-6 py-5 text-center md:px-8 ${i > 0 ? 'border-t border-hair sm:border-l sm:border-t-0' : ''}`}>
                  <dt className="text-sm text-mist">{f.label}</dt>
                  <dd className="mt-1 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
            <Ticks />
          </section>

          {/* Story */}
          <section id="story" className="relative grid scroll-mt-14 border-b border-hair bg-night md:grid-cols-2">
            <div className="px-6 py-12 md:border-r md:border-hair md:px-8 md:py-14">
              <Label>How I Got Here</Label>
              <div className="mt-6 max-w-[34rem] space-y-5 leading-relaxed text-frost/90">
                {profile.story.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center border-t border-hair px-6 py-16 md:border-t-0">
              <figure className="relative w-60 md:w-64">
                <span aria-hidden="true" className="absolute inset-0 -rotate-6 rounded-[3px] bg-[#e9e9e4] shadow-xl" />
                <span aria-hidden="true" className="absolute inset-0 rotate-[5deg] rounded-[3px] bg-[#f1f1ec] shadow-xl" />
                <div className="relative -rotate-1 rounded-[3px] bg-[#f7f7f3] p-3 pb-14 shadow-[0_24px_50px_rgba(0,0,0,0.55)]">
                  <img
                    src="/portrait.jpg"
                    alt={`Portrait of ${profile.name}`}
                    width={480}
                    height={480}
                    className="aspect-square w-full object-cover"
                  />
                  <figcaption className="absolute inset-x-0 bottom-4 text-center text-sm font-medium tracking-[-0.01em] text-[#2a2f36]">
                    Off the Clock
                  </figcaption>
                </div>
              </figure>
            </div>
            <Ticks />
          </section>

          {/* Experience */}
          <section id="experience" className="relative grid scroll-mt-14 border-b border-hair bg-night md:grid-cols-[1.15fr_1fr]">
            <div className="px-6 py-12 md:border-r md:border-hair md:px-8 md:py-14">
              <Label>Where I&apos;ve Worked</Label>
              <div className="mt-6">
                {experience.map((e) => {
                  const current = e.end === 'Present';
                  return (
                    <details key={`${e.short}-${e.start}`} className="role group border-b border-hair last:border-b-0" open={current}>
                      <summary className="flex cursor-pointer items-center gap-4 py-4">
                        <span
                          aria-hidden="true"
                          className={`grid h-11 w-11 flex-none place-items-center rounded-xl text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${
                            current ? 'bg-primer text-[#161b0b]' : 'bg-white/[0.07] text-frost ring-1 ring-inset ring-white/10'
                          }`}
                        >
                          {MONOGRAM[e.short] ?? e.short.slice(0, 2)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium leading-snug">{e.title}</span>
                          <span className="block text-sm text-mist">
                            at {e.company}
                            {e.engagementType ? `, ${e.engagementType.toLowerCase()}` : ''}
                          </span>
                        </span>
                        <span className="hidden flex-none text-right text-sm tabular-nums text-mist sm:block">
                          {e.start} to {e.end === 'Present' ? 'now' : e.end}
                        </span>
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="chev h-4 w-4 flex-none text-mist transition-transform">
                          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                      </summary>
                      <div className="pb-5 pl-[3.75rem]">
                        <p className="mb-2 text-sm tabular-nums text-mist sm:hidden">
                          {e.start} to {e.end === 'Present' ? 'now' : e.end}
                        </p>
                        <ul className="list-disc space-y-2 pl-4 text-[0.9375rem] leading-relaxed text-frost/85 marker:text-white/30">
                          {e.bullets.map((b, i) => (
                            <li key={i}>
                              <BulletText text={b} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  );
                })}
              </div>
            </div>
            <div className="border-t border-hair px-6 py-12 md:border-t-0 md:px-8 md:py-14">
              <Label>Where I Stand</Label>
              <div className="mt-6 max-w-[34rem] space-y-5 leading-relaxed text-frost/90">
                {profile.stance.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-10">
                <Schedule />
              </div>
              <a className="btn btn-light mt-10" href={profile.resumeHref} download>
                <DownloadIcon />
                Download My Résumé
              </a>
            </div>
            <Ticks />
          </section>

          {/* Projects */}
          <section id="projects" className="relative scroll-mt-14 border-b border-hair bg-night">
            <div className="px-6 pt-12 md:px-8 md:pt-14">
              <Label>Selected Projects</Label>
            </div>
            <div className="grid gap-5 px-6 pb-12 pt-6 md:grid-cols-2 md:px-8 md:pb-14">
              {projects.map((p) => (
                <article key={p.code} className="overflow-hidden rounded-2xl bg-white/[0.03] ring-1 ring-inset ring-white/10">
                  <div className="aspect-[480/220] border-b border-hair bg-[#0E1620] px-4 py-3">
                    <ProjectArt code={p.code} />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-mist">{p.context}</p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug tracking-[-0.02em]">{p.name}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-frost/85">
                      {p.problem} {p.solution}
                    </p>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed">
                      <span className="font-semibold text-primer">Result: </span>
                      {p.roi}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {p.stack.map((t) => (
                        <li key={t} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-mist ring-1 ring-inset ring-white/10">
                          {t}
                        </li>
                      ))}
                    </ul>
                    {p.githubHref && (
                      <a className="link mt-5 inline-block text-sm font-medium" href={p.githubHref}>
                        View the code on GitHub
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <Ticks />
          </section>

          {/* Skills + education */}
          <section className="relative grid border-b border-hair bg-night md:grid-cols-2">
            <div className="px-6 py-12 md:border-r md:border-hair md:px-8 md:py-14">
              <Label>What I Work With</Label>
              <dl className="mt-6 space-y-5">
                {techGroups.map((g) => (
                  <div key={g.tag}>
                    <dt className="text-sm font-medium text-frost">{g.tag}</dt>
                    <dd className="mt-1 text-[0.9375rem] leading-relaxed text-mist">{g.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="border-t border-hair px-6 py-12 md:border-t-0 md:px-8 md:py-14">
              <Label>Education</Label>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="text-sm font-medium">{credentials.school}</dt>
                  <dd className="mt-1 text-[0.9375rem] text-mist">{credentials.degree}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium">ASCM</dt>
                  <dd className="mt-1 text-[0.9375rem] text-mist">
                    {credentials.cert} ({credentials.certNote})
                  </dd>
                </div>
              </dl>
            </div>
            <Ticks />
          </section>

          {/* Contact */}
          <footer className="relative overflow-hidden">
            <div aria-hidden="true" className="glow pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60" />
            <div className="relative px-6 py-20 md:px-8 md:py-24">
              <h2 className="mx-auto max-w-[44rem] text-balance text-center text-[2.25rem] font-medium leading-[1.05] tracking-[-0.04em] md:text-[3.25rem]">
                Hiring for Supply Chain Analytics? I&apos;d Like to Hear About It.
              </h2>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a className="btn btn-primer" href={`mailto:${profile.email}`}>
                  <MailIcon />
                  Email Me
                </a>
                <a className="btn btn-ghost" href={profile.linkedinUrl}>
                  <LinkedInIcon />
                  LinkedIn
                </a>
                <a className="btn btn-ghost" href={profile.githubUrl}>
                  <GitHubIcon />
                  GitHub
                </a>
              </div>
              <p className="mt-8 text-center text-sm text-mist">{profile.email}</p>
            </div>
          </footer>
        </main>
        <div className="mx-auto h-16 max-w-[75rem] border-x border-hair" />
      </div>
    </>
  );
}
