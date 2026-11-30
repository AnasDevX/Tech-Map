import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { projects, levels } from '../data/projects.js';
import { tracks, groups } from '../data/tracks/index.js';
import { useProgress } from '../store/progress.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { useTitle } from '../components/common.jsx';
import { normalize } from '../lib/search.js';

export default function Projects() {
  useTitle('بنك المشاريع');
  const [params, setParams] = useSearchParams();
  const { savedProjects } = useProgress();
  const track = params.get('track') || 'all';
  const level = params.get('level') || 'all';
  const q = params.get('q') || '';
  const savedOnly = params.get('saved') === '1';
  const openId = params.get('open');
  const set = (k, v) => { const p = new URLSearchParams(params); if (!v || v === 'all') p.delete(k); else p.set(k, v); p.delete('open'); setParams(p, { replace: true }); };

  const list = useMemo(() => projects.filter((p) => (track === 'all' || p.track === track)
    && (level === 'all' || p.level === level)
    && (!savedOnly || savedProjects.includes(p.id))
    && (!q || normalize(`${p.name} ${p.idea} ${p.problem} ${p.tech.join(' ')}`).includes(normalize(q)))), [track, level, q, savedOnly, savedProjects]);

  return (
    <div className="container page">
      <div className="page-head">
        <h1>بنك المشاريع التطبيقية</h1>
        <p>{projects.length} مشروعًا تحل مشكلات واقعية، بثلاثة مستويات لكل مسار، ومناسبة لـ GitHub والسيرة الذاتية.</p>
      </div>
      <div className="filters">
        <input className="input" type="search" placeholder="ابحث في المشاريع…" value={q} onChange={(e) => set('q', e.target.value)} aria-label="البحث في المشاريع" />
        <select className="select" value={track} onChange={(e) => set('track', e.target.value)} aria-label="المسار">
          <option value="all">كل المسارات</option>
          {groups.map((g) => <optgroup key={g.id} label={g.name}>{tracks.filter((t) => t.group === g.id).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</optgroup>)}
        </select>
        <div className="chips" role="group" aria-label="المستوى">
          <button className={`chip ${level === 'all' ? 'active' : ''}`} onClick={() => set('level', 'all')}>كل المستويات</button>
          {Object.entries(levels).map(([k, v]) => <button key={k} className={`chip ${level === k ? 'active' : ''}`} onClick={() => set('level', k)}>{v}</button>)}
          <button className={`chip ${savedOnly ? 'active' : ''}`} onClick={() => set('saved', savedOnly ? null : '1')} aria-pressed={savedOnly}>المحفوظة ({savedProjects.length})</button>
        </div>
      </div>
      <p className="small muted" style={{ marginBottom: 12 }}>{list.length} مشروع</p>
      {list.length === 0 && <div className="empty"><h3>لا توجد مشاريع بهذه التصفية</h3><p>{savedOnly ? 'لم تحفظ أي مشروع بعد. اضغط أيقونة الحفظ بجانب أي مشروع.' : 'غيّر المسار أو المستوى.'}</p></div>}
      <div className="grid">
        {list.map((p) => <ProjectCard key={p.id} project={p} defaultOpen={openId === p.id} />)}
      </div>
    </div>
  );
}
