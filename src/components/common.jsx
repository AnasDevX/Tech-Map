import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Database, ChevronLeft } from 'lucide-react';
import { Icon } from '../lib/icons.jsx';
import { useProgress, trackStats } from '../store/progress.jsx';
import { levelLabels } from '../data/tracks/index.js';

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | خريطة التقنية مع أنس` : 'خريطة التقنية مع أنس';
  }, [title]);
}

export function ProgressBar({ pct, label }) {
  return (
    <div className="progress-row">
      <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label || 'نسبة التقدم'}>
        <span style={{ width: `${pct}%` }} />
      </div>
      <span className="pct">{pct}%</span>
    </div>
  );
}

export function BeginnerBadge({ level }) {
  const cls = level === 'high' ? 'badge-green' : level === 'mid' ? 'badge-amber' : 'badge-slate';
  return <span className={`badge ${cls}`}>{levelLabels[level]}</span>;
}

export function ResourceList({ items }) {
  return (
    <div className="res-list">
      {items.map((r) => (
        <a key={r.u} className="res" href={r.u} target="_blank" rel="noopener noreferrer">
          <div className="grow">
            <div className="rt">{r.t}</div>
            <div className="rs">{r.s}{r.f === false ? ' · يحتوي على محتوى مدفوع' : ' · مجاني'}</div>
          </div>
          <ExternalLink size={16} aria-hidden="true" />
          <span className="sr-only">(يفتح في نافذة جديدة)</span>
        </a>
      ))}
    </div>
  );
}

export function LangLogo({ lang, size }) {
  const [broken, setBroken] = useState(false);
  return (
    <span className={`lang-logo ${size === 'lg' ? 'lg' : ''}`}>
      {lang.logo && !broken
        ? <img src={lang.logo} alt={`شعار ${lang.name}`} loading="lazy" onError={() => setBroken(true)} />
        : <Database className="fallback" size={size === 'lg' ? 30 : 22} aria-hidden="true" />}
    </span>
  );
}

export function TrackCard({ track }) {
  const { progress } = useProgress();
  const st = trackStats(track, progress[track.id]);
  return (
    <Link to={`/tracks/${track.id}`} className="track-card">
      <div className="track-card-top">
        <span className="track-icon"><Icon name={track.icon} /></span>
        <div>
          <h4>{track.name}</h4>
          <div className="en">{track.en}</div>
        </div>
      </div>
      <p>{track.summary}</p>
      {st.started && <ProgressBar pct={st.pct} label={`التقدم في ${track.name}`} />}
    </Link>
  );
}

export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="مسار التنقل">
      {items.map((it, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          {i > 0 && <ChevronLeft size={14} aria-hidden="true" />}
          {it.to ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function TrackChips({ ids, tracks }) {
  return (
    <div className="chips">
      {ids.map((id) => {
        const t = tracks.find((x) => x.id === id);
        return t ? <Link key={id} className="chip" to={`/tracks/${id}`}><Icon name={t.icon} size={15} />{t.name}</Link> : null;
      })}
    </div>
  );
}
