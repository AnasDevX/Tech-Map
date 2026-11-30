import { Link, useSearchParams } from 'react-router-dom';
import { Info } from 'lucide-react';
import { tracks, groups } from '../data/tracks/index.js';
import { getLanguage } from '../data/languages.js';
import { Icon } from '../lib/icons.jsx';
import { useTitle } from '../components/common.jsx';

const ul = (arr) => <ul className="list">{arr.map((x) => <li key={x}>{x}</li>)}</ul>;
const criteria = [
  ['طبيعة العمل', (t) => ul(t.does)],
  ['المهارات المطلوبة', (t) => ul(t.skills)],
  ['اللغات المستخدمة', (t) => <div className="chips">{t.languages.map((l) => <Link key={l} className="chip ltr" to={`/languages/${l}`}>{getLanguage(l).name}</Link>)}</div>],
  ['الأدوات الأساسية', (t) => <div className="chips">{t.tools.map((x) => <span key={x} className="chip">{x}</span>)}</div>],
  ['المتطلبات السابقة', (t) => t.prereq],
  ['طبيعة المشاريع', (t) => t.projectsNature],
  ['الوظائف المرتبطة', (t) => ul(t.jobs)],
  ['نقطة البداية', (t) => t.start],
];

export default function CompareTracks() {
  useTitle('مقارنة المسارات');
  const [params, setParams] = useSearchParams();
  const ids = (params.get('t') || 'frontend,backend').split(',').filter((id) => tracks.some((t) => t.id === id)).slice(0, 3);
  const selected = ids.map((id) => tracks.find((t) => t.id === id));
  const update = (i, v) => {
    const next = [...ids];
    if (v) next[i] = v; else next.splice(i, 1);
    setParams({ t: [...new Set(next.filter(Boolean))].join(',') }, { replace: true });
  };
  const slots = selected.length < 3 ? [...selected, null] : selected;

  return (
    <div className="container page">
      <div className="page-head">
        <h1>مقارنة المسارات التقنية</h1>
        <p>اختر مسارين أو ثلاثة لترى الفروق بينها جنبًا إلى جنب.</p>
      </div>
      <div className="compare-pickers">
        {slots.map((t, i) => (
          <select key={i} className="select" value={t?.id || ''} onChange={(e) => update(i, e.target.value)} aria-label={`المسار ${i + 1}`}>
            <option value="">{t ? 'إزالة هذا المسار' : '+ أضف مسارًا'}</option>
            {groups.map((g) => (
              <optgroup key={g.id} label={g.name}>
                {tracks.filter((x) => x.group === g.id).map((x) => <option key={x.id} value={x.id} disabled={ids.includes(x.id) && x.id !== t?.id}>{x.name}</option>)}
              </optgroup>
            ))}
          </select>
        ))}
      </div>

      {selected.length < 2
        ? <div className="empty"><h3>اختر مسارين على الأقل</h3><p>استخدم القوائم أعلاه لإضافة المسارات.</p></div>
        : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">المعيار</th>
                  {selected.map((t) => (
                    <th key={t.id} scope="col">
                      <Link to={`/tracks/${t.id}`} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <span className="track-icon" style={{ width: 32, height: 32 }}><Icon name={t.icon} size={17} /></span>{t.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {criteria.map(([label, f]) => (
                  <tr key={label}><th scope="row">{label}</th>{selected.map((t) => <td key={t.id}>{f(t)}</td>)}</tr>
                ))}
                <tr><th scope="row">خارطة التعلم</th>{selected.map((t) => <td key={t.id}><Link className="link" to={`/tracks/${t.id}`}>افتح الخارطة</Link></td>)}</tr>
              </tbody>
            </table>
          </div>
        )}
      <div className="notice" style={{ marginTop: 18 }}>
        <Info size={17} aria-hidden="true" />
        <span>لا نعرض رواتب أو أرقامًا عن الطلب الوظيفي لأنها تتغير باستمرار وتحتاج مصادر رسمية حديثة. راجع قسم <Link className="link" to="/saudi">سوق العمل ورؤية 2030</Link> للمصادر الرسمية.</span>
      </div>
    </div>
  );
}
