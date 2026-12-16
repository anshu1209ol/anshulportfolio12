import React, { useMemo, useState } from 'react';
import { ArrowDownRight, SlidersHorizontal } from 'lucide-react';

const PROJECT_TYPES = [
  'Custom Web Application',
  'Business Management System',
  'API & Database Backend',
  'AI-Integrated Dashboard',
  'Organization Website',
];

const FEATURE_OPTIONS = [
  'Authentication & Roles',
  'Database Persistence',
  'Admin Dashboard',
  'REST API Integration',
  'Responsive Mobile UI',
  'Deployment & Hosting',
];

const BUDGET_RANGES = [
  'To Be Discussed',
  'Exploratory / MVP',
  'Under $250 / ₹20k',
  '$250–$600 / ₹20k–₹50k',
  '$600+ / ₹50k+',
];

const TIMELINES = ['2–4 Weeks', '1–2 Months', 'Flexible'];

const ProjectConfigurator = ({ onTransferBrief }) => {
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [features, setFeatures] = useState(['Responsive Mobile UI', 'Database Persistence']);
  const [businessGoal, setBusinessGoal] = useState('');
  const [budget, setBudget] = useState(BUDGET_RANGES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [notes, setNotes] = useState('');

  const toggleFeature = (feat) => {
    setFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const generatedBrief = useMemo(() => {
    const lines = [
      `Project Type: ${projectType}`,
      `Selected Features: ${features.length > 0 ? features.join(', ') : 'None selected'}`,
      `Timeline: ${timeline}`,
      `Estimated Budget Range: ${budget} (subject to scope review)`,
    ];
    if (businessGoal.trim()) lines.push(`Business Requirement: ${businessGoal.trim()}`);
    if (notes.trim()) lines.push(`Additional Notes: ${notes.trim()}`);
    return lines.join('\n');
  }, [projectType, features, timeline, budget, businessGoal, notes]);

  return (
    <section className="border-b border-hairline bg-obsidian py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cool font-medium">
            <SlidersHorizontal size={14} aria-hidden="true" />
            <span>Project Configurator</span>
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-text-primary">
            Build Your Project Brief.
          </h2>
          <p className="text-sm text-text-secondary">
            Select your requirements below to draft an editable brief, then transfer it into the
            enquiry form. Nothing is saved until you submit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 border border-hairline bg-void p-6 space-y-6">
            <div>
              <div className="font-mono text-xs text-text-muted uppercase mb-2">Project Type</div>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setProjectType(type)}
                    className={`px-3 py-1.5 text-xs border transition-colors ${
                      projectType === type
                        ? 'bg-cool text-void border-cool font-semibold'
                        : 'bg-obsidian text-text-secondary border-hairline hover:border-hairline-strong'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-xs text-text-muted uppercase mb-2">
                Required Features
              </div>
              <div className="flex flex-wrap gap-2">
                {FEATURE_OPTIONS.map((feat) => {
                  const active = features.includes(feat);
                  return (
                    <button
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      className={`px-3 py-1.5 text-xs border transition-colors ${
                        active
                          ? 'bg-text-primary text-void border-text-primary font-medium'
                          : 'bg-obsidian text-text-secondary border-hairline hover:border-hairline-strong'
                      }`}
                    >
                      {feat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-text-muted uppercase mb-2">
                  Estimated Budget Range
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3 py-2 bg-obsidian border border-hairline text-xs text-text-primary focus:border-cool focus:outline-none"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs text-text-muted uppercase mb-2">
                  Desired Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3 py-2 bg-obsidian border border-hairline text-xs text-text-primary focus:border-cool focus:outline-none"
                >
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="cfg-goal"
                className="block font-mono text-xs text-text-muted uppercase mb-1.5"
              >
                Business Requirements
              </label>
              <input
                id="cfg-goal"
                type="text"
                value={businessGoal}
                onChange={(e) => setBusinessGoal(e.target.value)}
                placeholder="e.g., Track inventory across 2 locations..."
                className="w-full px-3 py-2 bg-obsidian border border-hairline text-sm text-text-primary focus:border-cool focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-notes"
                className="block font-mono text-xs text-text-muted uppercase mb-1.5"
              >
                Additional Requirements
              </label>
              <textarea
                id="cfg-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any specific integrations or constraints..."
                className="w-full px-3 py-2 bg-obsidian border border-hairline text-sm text-text-primary focus:border-cool focus:outline-none resize-y"
              />
            </div>
          </div>

          {/* Generated Brief Preview */}
          <div className="lg:col-span-5 border border-hairline-strong bg-void p-6 space-y-5">
            <div className="font-mono text-xs text-warm uppercase">Generated Brief Preview</div>
            <pre className="whitespace-pre-wrap font-mono text-xs text-text-secondary bg-obsidian border border-hairline p-4 leading-relaxed">
              {generatedBrief}
            </pre>
            <button
              type="button"
              onClick={() => {
                if (onTransferBrief) onTransferBrief(generatedBrief);
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-text-primary text-void hover:bg-cool text-xs font-semibold transition-colors"
            >
              <span>Transfer Brief to Enquiry Form</span>
              <ArrowDownRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectConfigurator;
