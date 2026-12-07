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
      className={first ? 'pt-16 md:pt-20' : 'mt-20 border-t border-rule pt-10'}
    >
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
        <div className="mx-auto max-w-page px-6 pb-16 pt-16 md:pb-20 md:pt-24">
          <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-serif text-[2.75rem] font-semibold leading-[1.1] md:text-[3.25rem]">
                {profile.name}
              </h1>
              <p className="mt-2 text-xl text-band-muted">Supply chain data analyst</p>
            </div>
            <img
              src="/portrait.jpg"
              alt={`Portrait of ${profile.name}`}
              width={112}
              height={112}
              className="h-24 w-24 flex-none rounded-md object-cover ring-2 ring-white/20 sm:h-28 sm:w-28"
            />
          </div>
          <p className="mt-8 max-w-[38rem] text-[1.1875rem] leading-relaxed">{profile.subhead}</p>
          <p className="mt-4 max-w-[38rem] text-band-muted">{profile.seeking}</p>

          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
            <li>
              <a className="link font-medium" href={`mailto:${profile.email}`}>
                Email
              </a>
            </li>
            <li>
              <a className="link font-medium" href={profile.linkedinUrl}>
                LinkedIn
              </a>
            </li>
            <li>
              <a className="link font-medium" href={profile.githubUrl}>
                GitHub
              </a>
            </li>
            <li>
              <a className="link font-medium" href={profile.resumeHref} download>
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </div>
      </header>

      <main className="mx-auto max-w-page px-6 pb-24">
        <Section id="experience" title="Experience" first>
          <Schedule />

          <div className="mt-12 space-y-12">
            {experience.map((e) => (
              <article key={`${e.short}-${e.start}`} className="grid gap-x-8 gap-y-1 md:grid-cols-[9rem_1fr]">
                <p className="text-sm tabular-nums text-slate md:pt-1">
                  {e.start} to {e.end}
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
                  <span className="font-semibold">Result: </span>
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

        <footer className="mt-20 border-t border-rule pt-10">
          <p className="max-w-[38rem]">
            The best way to reach me is by email at{' '}
            <a className="link font-medium" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            .
          </p>
        </footer>
      </main>
    </>
  );
}
