// Everything about you lives here. The pages read from this file.

export const site = {
  name: 'Temitope Akinyele-olowu',
  role: 'Cybersecurity and DevSecOps engineer in training',
  location: 'London',
  timezone: 'Europe/London',
  email: 'olowurilwan2@gmail.com',
  available: true,
  intro: 'Aspiring cybersecurity and DevSecOps engineer, IT support associate, Microsoft AI engineering student, video editor and artist. I like systems enough to want to know exactly how they break.',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/temitope-akinyele-olowu-671b24328' },
    { label: 'GitHub', href: 'https://github.com/Monothecreator' },
    { label: 'Email', href: 'mailto:olowurilwan2@gmail.com' },
  ],
  marquee: ['Cybersecurity', 'DevSecOps', 'IT support', 'Microsoft AI', 'Video editing', 'Digital art'],
}

export interface Project {
  slug: string
  title: string
  client: string
  category: string
  year: string
  cover: string
  images?: string[]
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'adversarial-ai-red-team-lab',
    title: 'Adversarial AI Red-Team Lab',
    client: 'Personal project',
    category: 'AI security',
    year: '2026',
    cover: '/images/red-team-illustration.jpg',
    images: ['/images/red-team-dashboard.jpg', '/images/red-team-runs.jpg'],
    tint: '#e6e1f2',
    summary: 'An automated lab that attacks an LLM application on purpose, then scores how well the defences actually held.',
    role: ['Security testing', 'Engineering', 'Reporting'],
    deliverables: ['FastAPI service', 'Attack suite', 'Scoring engine', 'CI workflow'],
    link: 'https://github.com/Monothecreator/Adversarial-AI-Red-Team-Lab',
    body: [
      'Most advice about AI security is a checklist. This is an attempt to make it repeatable: a sandboxed LLM application, a set of attacks run against it, and a score that says whether the controls in front of the model did anything at all.',
      'The lab tests prompt injection and jailbreak resilience, indirect injection through retrieved documents, sensitive-data leakage using synthetic secrets, RAG poisoning scenarios and tool-authorisation boundaries. Each run ends in a security assessment rather than a pile of screenshots.',
      'The model sits behind a provider interface, so the same attack suite runs against a deterministic offline provider or a local Ollama instance without changing the API contract. Docker Compose and a CI workflow come with it.',
    ],
    size: 'large',
  },
  {
    slug: 'ai-threat-modelling',
    title: 'AI Threat Modelling',
    client: 'Personal project',
    category: 'Secure design',
    year: '2026',
    cover: '/images/threat-modelling-illustration.jpg',
    images: ['/images/threat-modelling-report.jpg', '/images/threat-modelling-input.jpg'],
    tint: '#dde7e4',
    summary: 'A deterministic analysis engine that reads an application architecture and finds the threats and attack paths before anything ships.',
    role: ['Threat modelling', 'Engineering'],
    deliverables: ['Analysis engine', 'FastAPI service', 'STRIDE rule set', 'Evaluation fixture'],
    link: 'https://github.com/Monothecreator/AI---powered-threat-modelling',
    body: [
      'You describe an architecture — components, connections, trust boundaries — and the engine returns findings: which threats apply, how they score, what evidence supports them and how to validate the fix. Input can be JSON, YAML or Python, and connections can carry protocol, data types and encryption metadata.',
      'The rules are deliberately independent of a language model. Deterministic checks cover SQL injection, authentication bypass, API abuse, data exposure, public storage, excessive permissions and prompt-injection trust boundaries, with STRIDE categories, CWE mappings and multi-hop attack-path analysis from internet-facing components to sensitive assets.',
      'Keeping detection explainable means a finding can be defended in a review. An AI layer can enrich the evidence later without making the core non-deterministic.',
    ],
    size: 'small',
  },
  {
    slug: 'autoheal-cloud',
    title: 'Autoheal Cloud',
    client: 'Personal project',
    category: 'Cloud security',
    year: '2026',
    cover: '/images/autoheal-cloud-cover.jpg',
    tint: '#dbe3ef',
    summary: 'A self-healing application platform: containerised app, Kubernetes manifests and Terraform, with secret scanning wired into the repo.',
    role: ['Platform', 'Infrastructure as code'],
    deliverables: ['Terraform configuration', 'Kubernetes manifests', 'Docker build', 'Secret scanning'],
    link: 'https://github.com/Monothecreator/autoheal-cloud',
    body: [
      'The goal was to build the platform I kept describing in interviews: an application that can notice it is unhealthy and recover, with the infrastructure written as code rather than clicked together in a console.',
      'It combines a Dockerised application, Kubernetes deployment manifests and Terraform for the cloud resources underneath, plus a gitleaks configuration so credentials cannot quietly land in the repository.',
      'The useful part was working through the failure paths — what restarts, what escalates, and what should wake a human instead of looping forever.',
    ],
    size: 'small',
  },
  {
    slug: 'pocket-ledger',
    title: 'Pocket Ledger',
    client: 'Personal project',
    category: 'Full-stack application',
    year: '2026',
    cover: '/images/pocket-ledger.jpg',
    tint: '#efe3d9',
    summary: 'An expense tracker with an AI assistant, where the account security is treated as a feature rather than an afterthought.',
    role: ['Full-stack', 'Security'],
    deliverables: ['Next.js application', 'PostgreSQL schema', 'Auth and MFA', 'Test suite'],
    link: 'https://github.com/Monothecreator/pocket-ledger',
    body: [
      'People sign in, add their expenses, and ask an assistant what they spent on food this month. Underneath it is Next.js 16 and React 19, PostgreSQL through Prisma, and Redis for shared rate-limit counters.',
      'The account side got the attention: Argon2id password hashing, signed short-lived HTTP-only session cookies, optional TOTP MFA with AES-256-GCM encrypted secrets, and generic recovery and verification responses so the API never confirms whether an account exists.',
      'Every expense query is scoped to the authenticated owner, rate-limited endpoints fail closed when Redis is unavailable, and the security claims have tests behind them instead of a paragraph in a README.',
    ],
    size: 'large',
  },
  {
    slug: 'devsecops-scan',
    title: 'DevSecOps Scan',
    client: 'Personal project',
    category: 'CI/CD security',
    year: '2025',
    cover: '/images/devsecops-scan.jpg',
    tint: '#e7e0d3',
    summary: 'A pipeline that scans infrastructure and code on every pull request, and blocks the merge on critical or high findings.',
    role: ['DevSecOps', 'CI/CD'],
    deliverables: ['GitHub Actions workflows', 'SAST with CodeQL', 'SCA and IaC scanning with Trivy', 'Terraform compliance checks'],
    link: 'https://github.com/Monothecreator/devsecops-scan',
    body: [
      'A small AWS application used as the testbed for shifting security left: static analysis of the code, composition analysis of the dependencies, and scanning of the Terraform that builds the environment.',
      'CodeQL handles SAST, Trivy covers vulnerable dependencies and infrastructure misconfigurations, and Terraform Compliance checks the infrastructure against policy written in a BDD style. All of it runs in GitHub Actions on pull requests.',
      'Critical and high findings block the merge. The point was never the tools — it was the gate: security as a condition of shipping rather than a quarterly report.',
    ],
    size: 'small',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Cybersecurity',
    body: 'Threat awareness, secure configuration and reading the logs before guessing. Still early in this, so I would rather show what I have done than describe what I could do.',
  },
  {
    title: 'DevSecOps',
    body: 'CI/CD pipelines, infrastructure as code and security checks placed inside the build instead of after it. Learned by shipping small things and breaking them on purpose.',
  },
  {
    title: 'IT support',
    body: 'Tickets, devices, accounts and the person on the other end of them. The job that taught me how systems actually fail and how much a clear answer is worth.',
  },
  {
    title: 'Microsoft AI engineering',
    body: 'Coursework and hands-on work with Azure AI services: prompt design, evaluation and the practical limits of a model inside a real workflow.',
  },
  {
    title: 'Video and digital art',
    body: 'Editing, pacing and visuals. The part of my work that trained the eye I now use on interfaces, dashboards and documentation.',
  },
]

export interface Certification {
  title: string
  issuer: string
  year: string
  credentialId?: string
  href?: string
}

export const certifications: Certification[] = [
  {
    title: 'Google Cybersecurity',
    issuer: 'Google',
    year: '2025',
    credentialId: 'G68BXYPHW450',
    href: 'https://www.coursera.org/account/accomplishments/specialization/G68BXYPHW450',
  },
  {
    title: 'Foundations of Cybersecurity',
    issuer: 'Google',
    year: '2024',
    credentialId: 'TL7B2Q2LBL9N',
    href: 'https://www.coursera.org/account/accomplishments/verify/TL7B2Q2LBL9N',
  },
  {
    title: 'On Cloud Nine — Cloud Computing Work Experience',
    issuer: 'Amazon, delivered by Springpod',
    year: '2026',
    credentialId: '37ln04sq556r',
    href: 'https://space.springpod.com/certificate/37ln04sq556r/share',
  },
  {
    title: 'BTEC Level 3 National Extended Diploma in Health and Social Care',
    issuer: 'London South East Colleges',
    year: '2022 to 2024',
  },
]
