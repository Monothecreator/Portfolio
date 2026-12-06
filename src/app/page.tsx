const projects = [
  { name: "freellmapi", desc: "Local LLM gateway with model routing", url: "https://github.com/hp/freellmapi", tags: ["DevSecOps", "AI"] },
  { name: "security-toolkit", desc: "Vulnerability scanning & hardening scripts", url: "https://github.com/hp/security-toolkit", tags: ["Security"] },
];

const experience = [
  { role: "DevSecOps Engineer", org: "Company", period: "2022–Present", desc: "CI/CD security, infra hardening, AI tooling." },
];

const photos = Array.from({ length: 6 }, (_, i) => `/photos/photo-${i + 1}.jpg`);
const videos = [
  { title: "Project Demo", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-zinc-950/80 backdrop-blur border-b border-zinc-800">
        <span className="font-mono font-bold text-emerald-400">hp</span>
        <div className="flex gap-6 text-sm text-zinc-400">
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#media" className="hover:text-white">Media</a>
          <a href="#experience" className="hover:text-white">Experience</a>
          <a href="#music" className="hover:text-white">Music</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold tracking-tight">DevSecOps & AI Engineer</h1>
        <p className="mt-4 text-zinc-400 text-lg max-w-2xl">
          Building secure, AI-powered systems. Also capturing moments through video, photography, and music.
        </p>
        <div className="mt-6 flex gap-4">
          <a href="https://github.com/hp" className="px-4 py-2 bg-emerald-500 text-black rounded font-medium hover:bg-emerald-400">GitHub</a>
          <a href="#projects" className="px-4 py-2 border border-zinc-700 rounded hover:border-zinc-500">View Work</a>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <a key={p.name} href={p.url} className="block p-6 border border-zinc-800 rounded-lg hover:border-emerald-500/50 transition">
              <h3 className="font-mono font-bold text-emerald-400">{p.name}</h3>
              <p className="mt-2 text-zinc-400 text-sm">{p.desc}</p>
              <div className="mt-3 flex gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 bg-zinc-800 rounded">{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Media */}
      <section id="media" className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Videos & Photography</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {videos.map((v) => (
            <div key={v.title} className="aspect-video rounded-lg overflow-hidden border border-zinc-800">
              <iframe src={v.url} title={v.title} className="w-full h-full" allowFullScreen />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4 mt-8">
          {photos.map((src, i) => (
            <div key={i} className="aspect-square bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-600 text-xs">
              Photo {i + 1}
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Experience</h2>
        <div className="space-y-6">
          {experience.map((e, i) => (
            <div key={i} className="border-l-2 border-emerald-500 pl-6">
              <h3 className="font-bold">{e.role}</h3>
              <p className="text-sm text-zinc-400">{e.org} · {e.period}</p>
              <p className="mt-1 text-zinc-300 text-sm">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Music */}
      <section id="music" className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Music</h2>
        <div className="p-6 border border-zinc-800 rounded-lg">
          <p className="text-zinc-400 text-sm">Embed your tracks here (Spotify/SoundCloud).</p>
          <iframe
            src="https://open.spotify.com/embed/track/4iV5W9uYEdYUVa79Axb7Rh"
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="mt-4 rounded"
          />
        </div>
      </section>

      <footer className="py-8 text-center text-zinc-600 text-xs">
        © {new Date().getFullYear()} · Built with Next.js
      </footer>
    </main>
  );
}