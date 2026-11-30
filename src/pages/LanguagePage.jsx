import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight, GitCompare } from 'lucide-react';
import { getLanguage, langTypes, languages } from '../data/languages.js';
import { tracks } from '../data/tracks/index.js';
import { useProgress } from '../store/progress.jsx';
import { LangLogo, BeginnerBadge, ResourceList, TrackChips, ProgressBar, useTitle } from '../components/common.jsx';
import NotFound from './NotFound.jsx';

const tabs = [
  { id: 'about', label: 'نظرة عامة' },
  { id: 'roadmap', label: 'خارطة التعلم' },
  { id: 'start', label: 'مثال ومصادر' },
];

export default function LanguagePage() {
  const { id } = useParams();
  const l = getLanguage(id);
  const [params, setParams] = useSearchParams();
  const { langSteps, toggleLangStep } = useProgress();
  useTitle(l?.name);
  if (!l) return <NotFound />;

  const tab = params.get('tab') || 'about';
  const done = langSteps[l.id] || [];
  const pct = Math.round((done.length / l.roadmap.length) * 100);
  const other = languages.find((x) => x.id !== l.id && x.type === l.type) || languages.find((x) => x.id !== l.id);

  return (
    <div className="container page" style={{ paddingTop: 24 }}>
      <Link to="/languages" className="back-link"><ArrowRight size={16} aria-hidden="true" />كل اللغات</Link>

      <div className="track-head">
        <LangLogo lang={l} size="lg" />
        <div className="grow">
          <h1 className="ltr" style={{ textAlign: 'right' }}>{l.name}</h1>
          <p>{l.summary}</p>
          <div className="chips" style={{ marginTop: 8 }}>
            <span className="badge badge-green">{langTypes[l.type]}</span>
            <BeginnerBadge level={l.beginner.level} />
          </div>
        </div>
        <Link className="btn btn-outline btn-sm" to={`/languages/compare?a=${l.id}&b=${other.id}`}><GitCompare size={16} aria-hidden="true" />قارنها بلغة أخرى</Link>
      </div>

      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => setParams(t.id === 'about' ? {} : { tab: t.id }, { replace: true })}>{t.label}</button>
        ))}
      </div>

      {tab === 'about' && (
        <div className="overview-grid">
          <div className="card">
            <h3>في ماذا تُستخدم؟</h3>
            <ul className="list">{l.uses.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="card">
            <h3>هل تناسب المبتدئين؟</h3>
            <p className="text-2">{l.beginner.note}</p>
          </div>
          <div className="card">
            <h3>المميزات</h3>
            <ul className="list">{l.pros.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="card">
            <h3>القيود</h3>
            <ul className="list">{l.cons.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="card wide">
            <h3>المسارات المرتبطة بها</h3>
            <TrackChips ids={l.tracks} tracks={tracks} />
          </div>
        </div>
      )}

      {tab === 'roadmap' && (
        <div style={{ maxWidth: 680 }}>
          <div style={{ marginBottom: 14 }}><ProgressBar pct={pct} label={`التقدم في ${l.name}`} /></div>
          <div className="lang-steps">
            {l.roadmap.map((step, i) => {
              const on = done.includes(i);
              return (
                <button key={step} className={`lang-step ${on ? 'done' : ''}`} onClick={() => toggleLangStep(l.id, i)} aria-pressed={on}>
                  <span className="num">{on ? <CheckCircle2 size={15} /> : i + 1}</span>
                  <span className="st">{step}</span>
                </button>
              );
            })}
          </div>
          <p className="small muted" style={{ marginTop: 10 }}>اضغط على الخطوة عند إتمامها.</p>
          <div className="card" style={{ marginTop: 20 }}>
            <h3>مشاريع للمبتدئين</h3>
            <ul className="list">{l.projects.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      )}

      {tab === 'start' && (
        <div className="overview-grid">
          <div className="card wide">
            <h3>مثال بسيط</h3>
            <pre className="code"><code>{l.code}</code></pre>
          </div>
          <div className="card wide">
            <h3>مصادر التعلم</h3>
            <ResourceList items={l.resources} />
          </div>
        </div>
      )}
    </div>
  );
}
