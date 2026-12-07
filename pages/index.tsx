import Head from 'next/head';
import BulletText from '@/components/BulletText';
import Schedule from '@/components/Schedule';
import { credentials, experience, profile, projects, techGroups } from '@/lib/data';

function Section({
  id,
  title,
  first = false,
  children,
}: {
  id: string;
  title: string;
  first?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={first ? 'pt-16 md:pt-20' : 'relative mt-20 border-t border-rule pt-10'}
    >
      {first ? (
        <span aria-hidden="true" className="mb-6 block h-[3px] w-12 bg-primer" />
      ) : (
        <span aria-hidden="true" className="absolute -top-px left-0 h-[3px] w-12 bg-primer" />
      )}
      <h2 id={`${id}-title`} className="font-serif text-[1.75rem] font-semibold leading-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${profile.name}, supply chain data analyst`}</title>
        <meta name="description" content={profile.subhead} />
      </Head>

      <header className="on-band border-b-[6px] border-primer bg-band text-white">
        <div className="mx-auto max-w-page px-6 pt-16 md:pt-24">
          <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-serif text-[2.75rem] font-semibold leading-[1.1] tracking-[-0.01em] md:text-[3.5rem]">
                {profile.name}
              </h1>
              <p className="mt-2 text-xl text-band-muted">Supply chain data analyst</p>
            </div>
            <img
              src="/portrait.jpg"
              alt={`Portrait of ${profile.name}`}
              width={112}
              height={112}
              className="h-24 w-24 flex-none rounded-lg object-cover shadow-[0_0_0_3px_#1F2D3F,0_0_0_5px_#B9C25A] sm:h-32 sm:w-32"
            />
          </div>
          <p className="mt-8 max-w-[38rem] text-[1.1875rem] leading-relaxed">{profile.subhead}</p>
          <p className="mt-4 max-w-[38rem] text-band-muted">{profile.seeking}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              className="rounded-md bg-primer px-5 py-2.5 font-semibold text-band transition-colors hover:bg-[#cdd67a]"
              href={`mailto:${profile.email}`}
            >
              Email me
            </a>
            <a
              className="rounded-md px-5 py-2.5 font-semibold text-white ring-1 ring-inset ring-white/40 transition-colors hover:bg-white/10 hover:ring-white/70"
              href={profile.resumeHref}
              download
            >
              Download résumé
            </a>
            <a className="link font-medium" href={profile.linkedinUrl}>
              LinkedIn
            </a>
            <a className="link font-medium" href={profile.githubUrl}>
              GitHub
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-1 border-t border-white/15 sm:grid-cols-3">
            {profile.facts.map((f, i) => (
              <div
                key={f.label}
                className={`py-5 sm:px-6 ${i === 0 ? 'sm:pl-0' : 'border-t border-white/15 sm:border-l sm:border-t-0'}`}
              >
                <dt className="text-sm text-band-muted">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <main className="mx-auto max-w-page px-6 pb-24">
        <Section id="experience" title="Experience" first>
          <Schedule />

          <div className="mt-12 space-y-12">
            {experience.map((e) => (
              <article
                key={`${e.short}-${e.start}`}
                className={`grid gap-x-8 gap-y-1 md:grid-cols-[9rem_1fr] ${
                  e.end === 'Present' ? '-ml-5 border-l-[3px] border-primer pl-[17px]' : ''
                }`}
              >
                <p className="text-sm tabular-nums text-slate md:pt-1">
                  {e.start} to {e.end}
                  {e.end === 'Present' && <span className="mt-1 block font-semibold text-primer-ink">Current role</span>}
                </p>
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{e.title}</h3>
                  <p className="text-slate">
                    {e.company}, {e.location}
                    {e.engagementType ? `. ${e.engagementType}.` : ''}
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-bar">
                    {e.bullets.map((b, i) => (
                      <li key={i}>
                        <BulletText text={b} />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Selected projects">
          <div className="mt-8 space-y-12">
            {projects.map((p) => (
              <article key={p.code}>
                <h3 className="text-lg font-semibold leading-snug">
                  {p.githubHref ? (
                    <a className="link" href={p.githubHref}>
                      {p.name}
                    </a>
                  ) : (
                    p.name
                  )}
                </h3>
                <p className="text-sm text-slate">{p.context}</p>
                <p className="mt-3">
                  {p.problem} {p.solution}
                </p>
                <p className="mt-3">
                  <span className="font-semibold text-primer-ink">Result: </span>
                  {p.roi}
                </p>
                <p className="mt-2 text-sm text-slate">Tools: {p.stack.join(', ')}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="mt-8 space-y-5">
            {techGroups.map((g) => (
              <div key={g.tag} className="grid gap-x-8 gap-y-1 md:grid-cols-[9rem_1fr]">
                <dt className="text-sm font-semibold md:pt-0.5">{g.tag}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <dl className="mt-8 space-y-5">
            <div className="grid gap-x-8 gap-y-1 md:grid-cols-[9rem_1fr]">
              <dt className="text-sm font-semibold md:pt-0.5">{credentials.school}</dt>
              <dd>{credentials.degree}</dd>
            </div>
            <div className="grid gap-x-8 gap-y-1 md:grid-cols-[9rem_1fr]">
              <dt className="text-sm font-semibold md:pt-0.5">ASCM</dt>
              <dd>
                {credentials.cert}, {credentials.certNote.toLowerCase()}
              </dd>
            </div>
          </dl>
        </Section>

      </main>

      <footer className="on-band border-t-[6px] border-primer bg-band text-white">
        <div className="mx-auto flex max-w-page flex-col gap-6 px-6 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-2xl font-semibold">Let&apos;s talk supply chain.</p>
            <p className="mt-1 text-band-muted">
              Email is the best way to reach me:{' '}
              <a className="link font-medium text-white" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </p>
          </div>
          <a
            className="self-start rounded-md bg-primer px-5 py-2.5 font-semibold text-band transition-colors hover:bg-[#cdd67a] sm:self-auto"
            href={`mailto:${profile.email}`}
          >
            Email me
          </a>
        </div>
      </footer>
    </>
  );
}
