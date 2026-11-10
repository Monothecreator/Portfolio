import { ArrowUpRight } from 'lucide-react'

import { site } from '../../data/site'
import { Certifications } from '../components/Certifications'
import { Lines, Parallax, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Lines as="h1" className="font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['Aspiring engineer,', 'permanent student']} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src="/images/portrait-about.jpg" alt={site.name} className="aspect-[3/4] rounded-image" strength={6} />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>
              My route into security did not start with a course. It started with a laptop that would not behave, the troubleshooting that followed, and the discovery that I liked finding out why something failed more than I liked fixing it quickly.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              I work in IT support, where the failures are real and the person waiting is usually on the phone. Alongside that I am building toward cybersecurity and DevSecOps: labs, pipelines, infrastructure as code, and reading logs until the story makes sense. I am also studying Microsoft AI engineering, because most of the systems I will be asked to defend have a model inside them now.
            </p>
            <p>
              Outside of work I edit video and make art, which is where I learned about pacing, taste and finishing something. I like short feedback loops, notes written down where the next person can find them, and being the person who actually reads the error message.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Certifications</h2>
            <div className="mt-4">
              <Certifications />
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
