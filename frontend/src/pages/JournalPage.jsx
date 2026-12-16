import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Search } from 'lucide-react';
import { JOURNAL_ENTRIES } from '../data/portfolioData';
import { useRouteMeta } from '../lib/useRouteMeta';

const JournalPage = () => {
  const { slug } = useParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const activeArticle = slug ? JOURNAL_ENTRIES.find((e) => e.slug === slug) : null;

  useRouteMeta(
    activeArticle ? activeArticle.title : 'Developer Journal',
    activeArticle
      ? activeArticle.summary
      : 'Technical notes, architecture decisions, and engineering milestones by Ansul.'
  );

  const categories = ['All', ...new Set(JOURNAL_ENTRIES.map((e) => e.category))];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return JOURNAL_ENTRIES.filter((entry) => {
      const catOk = category === 'All' || entry.category === category;
      const searchOk =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [search, category]);

  if (slug && activeArticle) {
    return (
      <div className="min-h-screen bg-void pt-24 pb-24">
        <article className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft size={14} />
            <span>Back to Journal</span>
          </Link>

          <header className="space-y-4 border-b border-hairline pb-8">
            <div className="font-mono text-xs text-cool">
              {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
            </div>
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-text-primary leading-tight">
              {activeArticle.title}
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">{activeArticle.summary}</p>
          </header>

          <div className="space-y-6 text-base text-text-secondary leading-relaxed">
            {activeArticle.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="space-y-3">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-warm font-medium">
            <BookOpen size={14} />
            <span>Developer Journal</span>
          </p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-text-primary">
            Engineering Notes &amp; Milestones.
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-hairline py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-mono border ${
                  category === cat
                    ? 'bg-text-primary text-void border-text-primary font-semibold'
                    : 'bg-obsidian text-text-secondary border-hairline'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              aria-label="Search journal notes"
              className="w-full pl-9 pr-3 py-2 bg-obsidian border border-hairline text-xs font-mono text-text-primary focus:border-cool focus:outline-none"
            />
          </div>
        </div>

        <div className="divide-y divide-hairline border-b border-hairline">
          {filtered.map((entry) => (
            <Link
              key={entry.slug}
              to={`/journal/${entry.slug}`}
              className="block py-8 group space-y-2"
            >
              <div className="font-mono text-xs text-cool">
                {entry.category} · {entry.date} · {entry.readTime}
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-text-primary group-hover:text-warm transition-colors">
                {entry.title}
              </h2>
              <p className="text-sm text-text-secondary max-w-2xl">{entry.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JournalPage;
