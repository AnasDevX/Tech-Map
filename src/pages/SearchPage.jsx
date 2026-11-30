import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { search, typeLabels } from '../lib/search.js';
import { useTitle } from '../components/common.jsx';

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const [type, setType] = useState('all');
  useTitle(q ? `نتائج البحث: ${q}` : 'البحث');
  const results = useMemo(() => search(q, 200), [q]);
  const counts = results.reduce((m, r) => ({ ...m, [r.type]: (m[r.type] || 0) + 1 }), {});
  const shown = type === 'all' ? results : results.filter((r) => r.type === type);

  return (
    <div className="container page" style={{ maxWidth: 880 }}>
      <div className="page-head"><h1>البحث</h1></div>
      <div className="search-box" style={{ marginBottom: 18 }}>
        <Search size={20} aria-hidden="true" />
        <input type="search" value={q} autoFocus placeholder="ابحث عن مسار، لغة، مهارة، مصطلح…" aria-label="البحث"
          onChange={(e) => { setType('all'); setParams(e.target.value ? { q: e.target.value } : {}, { replace: true }); }} />
      </div>
      {q && (
        <div className="chips" style={{ marginBottom: 18 }}>
          <button className={`chip ${type === 'all' ? 'active' : ''}`} onClick={() => setType('all')}>الكل ({results.length})</button>
          {Object.keys(typeLabels).filter((k) => counts[k]).map((k) => (
            <button key={k} className={`chip ${type === k ? 'active' : ''}`} onClick={() => setType(k)}>{typeLabels[k]} ({counts[k]})</button>
          ))}
        </div>
      )}
      {q && shown.length === 0 && <div className="empty"><h3>لا توجد نتائج</h3><p>جرّب كلمة أخرى بالعربية أو الإنجليزية.</p></div>}
      <div className="grid" style={{ gap: 8 }}>
        {shown.map((r, i) => (
          <Link key={r.url + i} to={r.url} className="res">
            <div className="grow">
              <div className="rt">{r.title}{r.sub && <span className="muted small"> · {r.sub}</span>}</div>
              <div className="rs" style={{ fontSize: '0.88rem' }}>{r.desc}</div>
            </div>
            <span className="badge">{typeLabels[r.type]}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
