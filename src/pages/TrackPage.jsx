import { useCallback, useEffect, useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { RotateCcw, ArrowRight, GitCompare } from 'lucide-react';
import { getTrack, tracks, roadmapNodes } from '../data/tracks/index.js';
import { getLanguage } from '../data/languages.js';
import { projectsByTrack } from '../data/projects.js';
import { useProgress, trackStats } from '../store/progress.jsx';
import { Icon } from '../lib/icons.jsx';
import { BeginnerBadge, ProgressBar, ResourceList, TrackChips, useTitle } from '../components/common.jsx';
import Roadmap from '../components/Roadmap.jsx';
import SkillDrawer from '../components/SkillDrawer.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import NotFound from './NotFound.jsx';

const tabs = [
  { id: 'roadmap', label: 'خارطة التعلم' },
  { id: 'overview', label: 'عن المسار' },
  { id: 'projects', label: 'المشاريع' },
];

export default function TrackPage() {
  const { id } = useParams();
  const track = getTrack(id);
  const [params, setParams] = useSearchParams();
  const { progress, setStatus, visit, resetTrack } = useProgress();
  useTitle(track?.name);

  const tab = params.get('tab') || 'roadmap';
  const nodeId = params.get('node');
  const nodes = useMemo(() => (track ? roadmapNodes(track) : []), [track]);
  const pmap = (track && progress[track.id]) || {};
  const stats = track ? trackStats(track, pmap) : null;

  const setParam = useCallback((k, v) => {
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      if (v == null) p.delete(k); else p.set(k, v);
      if (k === 'tab') p.delete('node');
      return p;
    }, { replace: k === 'node' });
  }, [setParams]);

  useEffect(() => { if (track && nodeId) visit(track.id, nodeId); }, [track, nodeId, visit]);

  if (!track) return <NotFound />;

  const idx = nodes.findIndex((n) => n.id === nodeId);
  const current = idx >= 0 ? nodes[idx] : null;

  return (
    <div className="container page" style={{ paddingTop: 24 }}>
      <Link to="/tracks" className="back-link"><ArrowRight size={16} aria-hidden="true" />كل المسارات</Link>

      <div className="track-head">
        <span className="track-icon"><Icon name={track.icon} size={24} /></span>
        <div className="grow">
          <h1>{track.name} <span className="en-inline">{track.en}</span></h1>
          <p>{track.summary} <BeginnerBadge level={track.beginner.level} /></p>
        </div>
        <div className="track-head-progress">
          <div className="small muted">{stats.done} من {stats.required} مهارة</div>
          <ProgressBar pct={stats.pct} label={`التقدم في ${track.name}`} />
          {stats.started && (
            <button className="link small" onClick={() => { if (window.confirm('هل تريد مسح تقدمك في هذا المسار؟')) resetTrack(track.id); }}>
              <RotateCcw size={13} aria-hidden="true" />إعادة تعيين
            </button>
          )}
        </div>
      </div>

      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => setParam('tab', t.id === 'roadmap' ? null : t.id)}>{t.label}</button>
        ))}
      </div>

      {tab === 'roadmap' && (
        <>
          <div className="rm-toolbar">
            <span className="small muted">ابدأ من الأعلى. اضغط على أي مهارة لتعرف تفاصيلها.</span>
            <div className="legend" aria-label="دليل الخارطة">
              <span><i className="lg-box" />أساسية</span>
              <span><i className="lg-box opt" />اختيارية</span>
              <span><i className="lg-box adv" />متقدمة</span>
            </div>
          </div>
          <Roadmap track={track} progressMap={pmap} selectedId={nodeId} onSelect={(sid) => setParam('node', sid)} />
        </>
      )}

      {tab === 'overview' && (
        <div className="overview-grid">
          <div className="card wide">
            <h3>ما هو المسار؟</h3>
            <p className="text-2">{track.what}</p>
            <p className="small" style={{ marginTop: 10 }}><strong>هل يناسب المبتدئين؟</strong> {track.beginner.note}</p>
          </div>
          <div className="card">
            <h3>ماذا يعمل المتخصص فيه؟</h3>
            <ul className="list">{track.does.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="card">
            <h3>الوظائف المرتبطة</h3>
            <ul className="list">{track.jobs.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="card">
            <h3>اللغات</h3>
            <div className="chips" style={{ marginBottom: 16 }}>
              {track.languages.map((lid) => <Link key={lid} className="chip ltr" to={`/languages/${lid}`}>{getLanguage(lid).name}</Link>)}
            </div>
            <h3>الأدوات</h3>
            <div className="chips">{track.tools.map((x) => <span key={x} className="chip">{x}</span>)}</div>
          </div>
          <div className="card">
            <h3>أفضل المصادر للبداية</h3>
            <ResourceList items={track.resources} />
          </div>
          <div className="card wide">
            <h3>مسارات مرتبطة</h3>
            <TrackChips ids={track.related} tracks={tracks} />
            <Link className="link small" style={{ marginTop: 12 }} to={`/compare?t=${[track.id, ...track.related.slice(0, 2)].join(',')}`}>
              <GitCompare size={15} aria-hidden="true" />قارنه بالمسارات المرتبطة
            </Link>
          </div>
        </div>
      )}

      {tab === 'projects' && (
        <div className="grid">
          {projectsByTrack(track.id).map((p) => <ProjectCard key={p.id} project={p} showTrack={false} />)}
        </div>
      )}

      {current && (
        <SkillDrawer
          track={track} skillId={current.id} kind={current.k} status={pmap[current.id]}
          onStatus={(st) => setStatus(track.id, current.id, st)} onClose={() => setParam('node', null)}
          onPrev={idx > 0 ? () => setParam('node', nodes[idx - 1].id) : null}
          onNext={idx < nodes.length - 1 ? () => setParam('node', nodes[idx + 1].id) : null}
        />
      )}
    </div>
  );
}
