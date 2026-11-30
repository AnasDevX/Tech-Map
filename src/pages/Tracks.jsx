import { Link, useSearchParams } from 'react-router-dom';
import { GitCompare } from 'lucide-react';
import { TrackCard, useTitle } from '../components/common.jsx';
import { tracks, groups } from '../data/tracks/index.js';

export default function Tracks() {
  useTitle('المسارات التقنية');
  const [params, setParams] = useSearchParams();
  const group = params.get('group') || 'all';
  const list = group === 'all' ? tracks : tracks.filter((t) => t.group === group);
  const shownGroups = groups.filter((g) => list.some((t) => t.group === g.id));

  return (
    <div className="container page">
      <div className="section-head" style={{ alignItems: 'center' }}>
        <div className="page-head" style={{ margin: 0 }}>
          <h1>المسارات التقنية</h1>
          <p>اضغط على أي مسار لترى خارطة تعلمه مباشرة.</p>
        </div>
        <Link to="/compare" className="btn btn-outline btn-sm"><GitCompare size={16} aria-hidden="true" />قارن بين المسارات</Link>
      </div>

      <div className="chips" role="group" aria-label="تصفية حسب المجموعة" style={{ margin: '8px 0 24px' }}>
        <button className={`chip ${group === 'all' ? 'active' : ''}`} onClick={() => setParams({}, { replace: true })}>الكل</button>
        {groups.map((g) => <button key={g.id} className={`chip ${group === g.id ? 'active' : ''}`} onClick={() => setParams({ group: g.id }, { replace: true })}>{g.name}</button>)}
      </div>

      {shownGroups.map((g) => (
        <div className="group-block" key={g.id}>
          <div className="group-title"><h3>{g.name}</h3><span>{g.desc}</span></div>
          <div className="grid grid-4">
            {list.filter((t) => t.group === g.id).map((t) => <TrackCard key={t.id} track={t} />)}
          </div>
        </div>
      ))}
    </div>
  );
}
