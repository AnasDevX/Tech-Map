import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, GitCompare, ArrowLeft } from 'lucide-react';
import SearchBox from '../components/SearchBox.jsx';
import { TrackCard, useTitle } from '../components/common.jsx';
import { tracks, groups } from '../data/tracks/index.js';
import { useProgress } from '../store/progress.jsx';

export default function Home() {
  useTitle('');
  const { last } = useProgress();
  const [group, setGroup] = useState('all');
  const lastTrack = last && tracks.find((t) => t.id === last.trackId);
  const list = group === 'all' ? tracks : tracks.filter((t) => t.group === group);

  return (
    <>
      <section className="hero container">
        <h1>مستقبلك التقني يبدأ هنا.</h1>
        <p>اكتشف المسارات واللغات البرمجية، واعرف من وين تبدأ.</p>
        <div className="hero-search"><SearchBox /></div>
        <div className="hero-links">
          <Link to="/quiz" className="btn btn-primary"><Compass size={17} aria-hidden="true" />ما أعرف من وين أبدأ</Link>
          <Link to="/compare" className="btn btn-outline"><GitCompare size={17} aria-hidden="true" />قارن بين المسارات</Link>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: 72 }}>
        {lastTrack && (
          <div className="continue" style={{ marginBottom: 28 }}>
            <div>
              <div className="small muted">تابع من حيث توقفت</div>
              <strong>{lastTrack.name}</strong>
            </div>
            <Link className="btn btn-primary btn-sm" to={`/tracks/${lastTrack.id}${last.skillId ? `?node=${last.skillId}` : ''}`}>
              استكمل <ArrowLeft size={16} aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="section-head">
          <h2>اختر مسارك</h2>
        </div>
        <div className="chips" role="group" aria-label="تصفية المسارات" style={{ marginBottom: 18 }}>
          <button className={`chip ${group === 'all' ? 'active' : ''}`} onClick={() => setGroup('all')}>الكل</button>
          {groups.map((g) => <button key={g.id} className={`chip ${group === g.id ? 'active' : ''}`} onClick={() => setGroup(g.id)}>{g.name}</button>)}
        </div>
        <div className="grid grid-4">
          {list.map((t) => <TrackCard key={t.id} track={t} />)}
        </div>
      </div>
    </>
  );
}
