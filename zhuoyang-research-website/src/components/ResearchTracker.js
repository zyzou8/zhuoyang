import { useEffect, useState } from 'react';

// Edit these counts as papers move through the pipeline.
const PIPELINE = [
  { label: "Under review", count: 2, color: "#475569" },
  { label: "Ongoing", count: 2, color: "#94a3b8" },
  { label: "Planning", count: 1, color: "#cbd5e1" },
];

// Paper submission deadlines, Anywhere on Earth (UTC-12). Passed deadlines are
// hidden automatically; estimated: true marks dates not yet officially announced.
const DEADLINES = [
  { venue: "CVPR 2027", date: "2026-11-16", link: "https://cvpr.thecvf.com/Conferences/2027/CallForPapers" },
  { venue: "ACL 2027 (ARR Jan)", date: "2027-01-04", link: "https://2027.aclweb.org/calls/main/" },
  { venue: "IJCAI 2027", date: "2027-01-11", link: "https://2027.ijcai.org/ijcai-2027-call-for-papers-main-track/" },
  { venue: "ICML 2027", date: "2027-01-22", link: "https://icml.cc/Conferences/2027/CallForPapers" },
  { venue: "KDD 2027 (Cycle 2)", date: "2027-02-08", estimated: true, link: "https://kdd2027.kdd.org/research-track-call-for-papers/" },
  { venue: "ICCV 2027", date: "2027-03-08", estimated: true, link: "https://iccv.thecvf.com/" },
  { venue: "COLM 2027", date: "2027-03-31", estimated: true, link: "https://colmweb.org/" },
  { venue: "NeurIPS 2027", date: "2027-05-14", estimated: true, link: "https://neurips.cc/" },
  { venue: "EMNLP 2027 (ARR May)", date: "2027-05-28", estimated: true, link: "https://aclrollingreview.org/dates" },
  { venue: "AAAI 2028", date: "2027-07-28", estimated: true, link: "https://aaai.org/conference/aaai/" },
  { venue: "ICLR 2028", date: "2027-09-24", estimated: true, link: "https://iclr.cc/" },
];
const DEADLINE_PREVIEW_COUNT = 4;
const URGENT_DAYS = 14;

// 23:59:59 AoE on the given day is 11:59:59 UTC on the following day.
function aoeDeadline(date) {
  const [y, m, d] = date.split('-').map(Number);
  return Date.UTC(y, m - 1, d + 1, 11, 59, 59);
}

function formatDate(date) {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

function formatRemaining(ms) {
  const hours = Math.floor(ms / 3600000);
  if (hours < 48) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}

export default function ResearchTracker() {
  // The site is statically exported, so "now" is only known in the browser.
  const [now, setNow] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const total = PIPELINE.reduce((sum, s) => sum + s.count, 0);
  const upcoming = now === null ? [] : DEADLINES
    .map((d) => ({ ...d, remaining: aoeDeadline(d.date) - now }))
    .filter((d) => d.remaining > 0);
  const shown = showAll ? upcoming : upcoming.slice(0, DEADLINE_PREVIEW_COUNT);

  return (
    <div>
      <h2 className="text-base font-bold text-gray-800 mb-3">Research Pipeline</h2>

      <div className="flex h-1.5 rounded-full overflow-hidden mb-3">
        {PIPELINE.map((s) => (
          <div key={s.label} style={{ width: `${(s.count / total) * 100}%`, backgroundColor: s.color }} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 mb-6">
        {PIPELINE.map((s) => (
          <div key={s.label} className="bg-gray-50 rounded-md py-2 text-center">
            <div className="text-xl font-bold text-gray-900 leading-none">{s.count}</div>
            <div className="flex items-center justify-center gap-1 mt-1.5">
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
              <span className="text-[11px] text-gray-500 leading-none">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-base font-bold text-gray-800 mb-3">Upcoming Deadlines</h2>
      <ul className="space-y-2">
        {shown.map((d) => (
          <li key={d.venue} className="flex items-baseline gap-2 text-xs">
            <a
              href={d.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-0 truncate font-medium text-gray-700 hover:text-gray-900 hover:underline"
            >
              {d.venue}
            </a>
            <span className="text-gray-400 flex-shrink-0">
              {d.estimated ? `~${formatDate(d.date)}` : formatDate(d.date)}
            </span>
            <span
              className={`w-9 text-right font-semibold flex-shrink-0 tabular-nums ${
                d.remaining < URGENT_DAYS * 86400000 ? 'text-red-600' : 'text-gray-600'
              }`}
            >
              {formatRemaining(d.remaining)}
            </span>
          </li>
        ))}
      </ul>
      {upcoming.length > DEADLINE_PREVIEW_COUNT && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="mt-3 text-xs font-medium text-gray-500 hover:text-gray-900 hover:underline"
        >
          {showAll ? 'Show less' : `Show all (${upcoming.length})`}
        </button>
      )}
      <p className="mt-2 text-[11px] text-gray-400">Paper deadlines, AoE. ~ = estimated.</p>
    </div>
  );
}
