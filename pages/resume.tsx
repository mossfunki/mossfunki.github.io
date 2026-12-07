import Head from 'next/head';
import Link from 'next/link';
import BulletText from '@/components/BulletText';
import { credentials, experience, profile, techGroups } from '@/lib/data';

/** Plain, ATS-friendly résumé. Also the source for public/resume.pdf (print to PDF). */
export default function Resume() {
  return (
    <>
      <Head>
        <title>{`${profile.name}, résumé`}</title>
        <meta name="description" content={`Résumé for ${profile.name}, supply chain data analyst.`} />
      </Head>

      <main className="mx-auto max-w-page px-6 py-12 print:max-w-none print:px-0 print:py-0">
        <nav className="print-hidden mb-10 flex items-center justify-between">
          <Link href="/" className="link">
            Back to site
          </Link>
          <button onClick={() => window.print()} className="link">
            Print or save as PDF
          </button>
        </nav>

        <header className="border-b border-rule pb-5">
          <h1 className="text-[2.25rem] font-semibold leading-tight tracking-[-0.03em]">{profile.name}</h1>
          <p className="mt-1 text-slate">
            {profile.email}, {profile.linkedin}, {profile.site}
          </p>
        </header>

        <section className="mt-6" aria-labelledby="r-summary">
          <h2 id="r-summary" className="text-lg font-semibold tracking-[-0.01em]">Summary</h2>
          <p className="mt-2">{profile.subhead}</p>
        </section>

        <section className="mt-6" aria-labelledby="r-exp">
          <h2 id="r-exp" className="text-lg font-semibold tracking-[-0.01em]">Experience</h2>
          <div className="mt-3 space-y-5">
            {experience.map((e) => (
              <div key={`${e.short}-${e.start}`} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">{e.title}</h3>
                  <p className="text-sm tabular-nums text-slate">
                    {e.start} to {e.end}
                  </p>
                </div>
                <p className="text-slate">
                  {e.company}, {e.location}
                  {e.engagementType ? `. ${e.engagementType}.` : ''}
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {e.bullets.map((b, i) => (
                    <li key={i}>
                      <BulletText text={b} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 break-inside-avoid" aria-labelledby="r-skills">
          <h2 id="r-skills" className="text-lg font-semibold tracking-[-0.01em]">Skills</h2>
          <dl className="mt-2 space-y-1">
            {techGroups.map((g) => (
              <div key={g.tag}>
                <dt className="inline font-semibold">{g.tag}: </dt>
                <dd className="inline">{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-6 break-inside-avoid" aria-labelledby="r-edu">
          <h2 id="r-edu" className="text-lg font-semibold tracking-[-0.01em]">Education</h2>
          <p className="mt-2">
            {credentials.degree}, {credentials.school}
          </p>
          <p>
            {credentials.cert}, {credentials.certNote.toLowerCase()}
          </p>
        </section>
      </main>
    </>
  );
}
