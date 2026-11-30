import { Link, useSearchParams } from 'react-router-dom';
import { languages, getLanguage, langTypes } from '../data/languages.js';
import { tracks, levelLabels } from '../data/tracks/index.js';
import { LangLogo, Crumbs, useTitle } from '../components/common.jsx';

const rows = [
  ['التصنيف', (l) => langTypes[l.type]],
  ['سنة الظهور', (l) => l.year],
  ['الأسلوب', (l) => l.paradigm],
  ['نظام الأنواع', (l) => l.typing],
  ['طريقة التنفيذ', (l) => l.exec],
  ['مناسبة المبتدئين', (l) => <><strong>{levelLabels[l.beginner.level]}</strong><div className="small">{l.beginner.note}</div></>],
  ['الاستخدامات', (l) => <ul className="list">{l.uses.map((x) => <li key={x}>{x}</li>)}</ul>],
  ['المميزات', (l) => <ul className="list">{l.pros.map((x) => <li key={x}>{x}</li>)}</ul>],
  ['القيود', (l) => <ul className="list">{l.cons.map((x) => <li key={x}>{x}</li>)}</ul>],
  ['المسارات', (l) => <div className="chips">{l.tracks.map((id) => <Link key={id} className="chip" to={`/tracks/${id}`}>{tracks.find((t) => t.id === id).name}</Link>)}</div>],
];

export default function LanguageCompare() {
  const [params, setParams] = useSearchParams();
  const a = getLanguage(params.get('a')) || languages[0];
  const b = getLanguage(params.get('b')) || languages[1];
  useTitle(`مقارنة ${a.name} و${b.name}`);
  const set = (k, v) => { const p = new URLSearchParams(params); p.set(k, v); setParams(p, { replace: true }); };

  return (
    <div className="container page">
      <Crumbs items={[{ to: '/', label: 'الرئيسية' }, { to: '/languages', label: 'اللغات البرمجية' }, { label: 'مقارنة' }]} />
      <div className="page-head">
        <h1>مقارنة بين لغتين</h1>
        <p>لا توجد لغة "أفضل" مطلقًا؛ الأنسب هو ما يخدم المسار الذي تريده.</p>
      </div>
      <div className="compare-pickers" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        {[['a', a], ['b', b]].map(([k, l]) => (
          <select key={k} className="select" value={l.id} onChange={(e) => set(k, e.target.value)} aria-label={k === 'a' ? 'اللغة الأولى' : 'اللغة الثانية'}>
            {languages.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        ))}
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">المعيار</th>
              {[a, b].map((l) => (
                <th key={l.id} scope="col"><Link to={`/languages/${l.id}`} style={{ display: 'flex', gap: 10, alignItems: 'center' }}><LangLogo lang={l} />{l.name}</Link></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, f]) => (
              <tr key={label}><th scope="row">{label}</th><td>{f(a)}</td><td>{f(b)}</td></tr>
            ))}
            <tr>
              <th scope="row">مثال</th>
              <td><pre className="code"><code>{a.code}</code></pre></td>
              <td><pre className="code"><code>{b.code}</code></pre></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
