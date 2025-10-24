"use client";

import { useMemo, useState } from 'react';

type Skill = {
  id: string;
  name: string;
  category: 'Foundations' | 'Backend' | 'Frontend' | 'DevOps' | 'Data' | 'Career';
  level: 1 | 2 | 3; // 1: Beginner, 2: Intermediate, 3: Advanced
};

const ALL_SKILLS: Skill[] = [
  { id: 'lang', name: 'One Programming Language (JavaScript/TypeScript, Python, Java, Go, C#)', category: 'Foundations', level: 1 },
  { id: 'ds-algo', name: 'Data Structures & Algorithms', category: 'Foundations', level: 2 },
  { id: 'git', name: 'Git & GitHub', category: 'Foundations', level: 1 },
  { id: 'http', name: 'HTTP, REST, JSON', category: 'Foundations', level: 1 },
  { id: 'sql', name: 'SQL & Relational Databases', category: 'Backend', level: 2 },
  { id: 'api', name: 'API Design (REST/GraphQL)', category: 'Backend', level: 2 },
  { id: 'node', name: 'Node.js & Express/NestJS', category: 'Backend', level: 2 },
  { id: 'react', name: 'React/Next.js', category: 'Frontend', level: 2 },
  { id: 'html-css', name: 'HTML & CSS', category: 'Frontend', level: 1 },
  { id: 'ts', name: 'TypeScript', category: 'Frontend', level: 2 },
  { id: 'testing', name: 'Testing (Jest/Playwright)', category: 'Frontend', level: 2 },
  { id: 'docker', name: 'Docker & Containers', category: 'DevOps', level: 2 },
  { id: 'cloud', name: 'Cloud Basics (AWS/GCP/Azure)', category: 'DevOps', level: 2 },
  { id: 'ci', name: 'CI/CD (GitHub Actions)', category: 'DevOps', level: 2 },
  { id: 'system-design', name: 'System Design Basics', category: 'Backend', level: 3 },
  { id: 'metrics', name: 'Monitoring & Logging', category: 'DevOps', level: 2 },
  { id: 'security', name: 'Security Basics (AuthN/Z, OWASP)', category: 'Backend', level: 2 },
  { id: 'portfolio', name: 'Portfolio & Projects', category: 'Career', level: 1 },
  { id: 'resume', name: 'Resume & LinkedIn', category: 'Career', level: 1 },
  { id: 'interviews', name: 'Interview Prep', category: 'Career', level: 2 }
];

const levelLabel = (n: Skill['level']) => ({ 1: 'Beginner', 2: 'Intermediate', 3: 'Advanced' }[n]);

export default function Page() {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<Skill['level'] | 0>(0);

  const filtered = useMemo(() => {
    return ALL_SKILLS.filter((s) => {
      const matchesQuery = s.name.toLowerCase().includes(query.toLowerCase());
      const matchesLevel = level === 0 || s.level === level;
      return matchesQuery && matchesLevel;
    });
  }, [query, level]);

  return (
    <main className="space-y-12">
      <section className="rounded-2xl bg-gradient-to-br from-brand-50 to-white p-8 ring-1 ring-brand-100">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Become an SDE</h1>
        <p className="mt-2 max-w-2xl text-gray-600">
          A concise, practical roadmap to becoming a Software Development Engineer. Filter skills, explore
          resources, and track your progress.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            placeholder="Search skills (e.g., TypeScript, System Design)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200 sm:w-56"
            value={level}
            onChange={(e) => setLevel(Number(e.target.value) as any)}
          >
            <option value={0}>All levels</option>
            <option value={1}>Beginner</option>
            <option value={2}>Intermediate</option>
            <option value={3}>Advanced</option>
          </select>
        </div>
      </section>

      <section id="roadmap" className="space-y-6">
        <h2 className="text-xl font-semibold">Roadmap</h2>
        <ol className="grid gap-4 sm:grid-cols-2">
          {[
            'Pick one language and stick with it for 3-6 months',
            'Build 2-3 small projects end-to-end',
            'Learn DS/Algo to be interview-ready',
            'Understand web: HTTP, REST, auth, databases',
            'Deploy something to the cloud',
            'Prepare a focused resume and portfolio',
          ].map((item, i) => (
            <li key={i} className="rounded-lg border p-4 text-sm text-gray-700">
              <span className="mr-2 rounded bg-brand-100 px-2 py-0.5 text-xs font-medium text-brand-700">{i + 1}</span>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" className="space-y-4">
        <h2 className="text-xl font-semibold">Skills</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <div key={s.id} className="rounded-xl border p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">{s.name}</h3>
                <span className="badge">{levelLabel(s.level)}</span>
              </div>
              <div className="mt-3 flex gap-2">
                <a className="text-sm text-brand-700 hover:underline" href={`#resources-${s.id}`}>Resources</a>
                <a className="text-sm text-gray-600 hover:underline" href={`#faq`}>Tips</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="resources" className="space-y-4">
        <h2 className="text-xl font-semibold">Resources</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <ResourceCard
            id="lang"
            title="Pick a Language"
            items={[
              { label: 'JavaScript/TypeScript Handbook', href: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
              { label: 'Python Tutorial', href: 'https://docs.python.org/3/tutorial/' },
              { label: 'Java Tutorials', href: 'https://docs.oracle.com/javase/tutorial/' }
            ]}
          />
          <ResourceCard
            id="ds-algo"
            title="DS & Algorithms"
            items={[
              { label: 'neetcode.io Roadmap', href: 'https://neetcode.io/roadmap' },
              { label: 'VisuAlgo', href: 'https://visualgo.net' },
              { label: 'CLRS (Book)', href: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms-fourth-edition/' }
            ]}
          />
          <ResourceCard
            id="system-design"
            title="System Design"
            items={[
              { label: 'System Design Primer', href: 'https://github.com/donnemartin/system-design-primer' },
              { label: 'ByteByteGo YouTube', href: 'https://www.youtube.com/c/ByteByteGo' }
            ]}
          />
          <ResourceCard
            id="deploy"
            title="Deploy"
            items={[
              { label: 'Vercel Docs', href: 'https://vercel.com/docs' },
              { label: 'Docker Getting Started', href: 'https://docs.docker.com/get-started/' }
            ]}
          />
        </div>
      </section>

      <section id="faq" className="space-y-4">
        <h2 className="text-xl font-semibold">FAQ</h2>
        <details className="rounded-lg border p-4">
          <summary className="cursor-pointer font-medium">How long does it take?</summary>
          <p className="mt-2 text-gray-700">3-12 months for entry roles depending on intensity and prior experience.</p>
        </details>
        <details className="rounded-lg border p-4">
          <summary className="cursor-pointer font-medium">How many projects should I build?</summary>
          <p className="mt-2 text-gray-700">Two solid, end-to-end projects that you can demo confidently.</p>
        </details>
        <details className="rounded-lg border p-4">
          <summary className="cursor-pointer font-medium">What about competitive programming?</summary>
          <p className="mt-2 text-gray-700">Useful for some companies; focus on DS/Algo fundamentals first.</p>
        </details>
      </section>
    </main>
  );
}

function ResourceCard({ id, title, items }: { id: string; title: string; items: { label: string; href: string }[] }) {
  return (
    <div id={`resources-${id}`} className="rounded-xl border p-4">
      <h3 className="font-medium">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((it) => (
          <li key={it.href}>
            <a className="text-brand-700 hover:underline" href={it.href} target="_blank" rel="noreferrer">
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
