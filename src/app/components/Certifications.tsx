import { ArrowUpRight } from 'lucide-react'

import { certifications } from '../../data/site'

/** Shared by the home page and the about page; `compact` drops the credential links and ids. */
export function Certifications({ compact = false }: { compact?: boolean }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {certifications.map((c) => (
        <li key={c.title} className="grid gap-1 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
          <span className="text-[14px] tabular-nums text-faint">{c.year}</span>
          <span>
            <span className="block text-pretty text-[16px] font-medium">{c.title}</span>
            <span className="block text-[14.5px] text-muted">{c.issuer}</span>
            {!compact && c.href && (
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="link-draw mt-1 inline-flex items-center gap-1 text-[13.5px] text-muted hover:text-fg"
              >
                {c.credentialId ? `Verify · ${c.credentialId}` : 'Verify credential'}
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
            {!compact && !c.href && c.credentialId && <span className="mt-1 block text-[13.5px] text-faint">Credential ID {c.credentialId}</span>}
          </span>
        </li>
      ))}
    </ol>
  )
}
