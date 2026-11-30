import { Info, ExternalLink } from 'lucide-react';
import { sectors, officialSources } from '../data/saudi.js';
import { tracks } from '../data/tracks/index.js';
import { Icon } from '../lib/icons.jsx';
import { TrackChips, useTitle } from '../components/common.jsx';

const SourceLinks = ({ items }) => (
  <div className="chips">
    {items.map((s) => (
      <a key={s.u} className="chip" href={s.u} target="_blank" rel="noopener noreferrer">{s.t}<ExternalLink size={13} aria-hidden="true" /></a>
    ))}
  </div>
);

export default function Saudi() {
  useTitle('سوق العمل السعودي ورؤية 2030');
  return (
    <div className="container page">
      <div className="page-head">
        <h1>سوق العمل السعودي ورؤية 2030</h1>
        <p>أين تستخدم مهاراتك التقنية في القطاعات السعودية.</p>
      </div>

      <div className="grid grid-3">
        {sectors.map((s) => (
          <article key={s.id} className="card sector-card">
            <div className="sector-head">
              <span className="track-icon"><Icon name={s.icon} /></span>
              <h2 style={{ fontSize: '1.05rem' }}>{s.name}</h2>
            </div>
            <TrackChips ids={s.tracks.slice(0, 3)} tracks={tracks} />
            <details>
              <summary>التفاصيل وأفكار المشاريع</summary>
              <div>
                <p className="text-2 small">{s.summary}</p>
                <ul className="list small">{s.how.map((x) => <li key={x}>{x}</li>)}</ul>
                <div>
                  <strong className="small">أفكار مشاريع</strong>
                  <ul className="list small" style={{ marginTop: 6 }}>{s.ideas.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <SourceLinks items={s.sources} />
              </div>
            </details>
          </article>
        ))}
      </div>

      <div className="notice" style={{ marginTop: 28 }}>
        <Info size={17} aria-hidden="true" />
        <span>لا نعرض أرقامًا أو إحصاءات؛ للمستهدفات والبيانات الرسمية الحديثة راجع المصادر الرسمية:</span>
      </div>
      <div style={{ marginTop: 12 }}><SourceLinks items={officialSources} /></div>
    </div>
  );
}
