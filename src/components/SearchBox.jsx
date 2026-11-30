import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { search, typeLabels } from '../lib/search.js';

// بحث فوري مع قائمة نتائج قابلة للتنقل بلوحة المفاتيح
export default function SearchBox({ autoFocus, placeholder = 'ابحث عن مسار، لغة، أو مهارة… مثل: Python، الأمن السيبراني، Docker' }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const nav = useNavigate();
  const wrap = useRef(null);
  const listId = useId();
  const results = useMemo(() => search(q, 8), [q]);

  useEffect(() => {
    const close = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  useEffect(() => setActive(0), [q]);

  const go = (url) => { setOpen(false); setQ(''); nav(url); };
  const all = () => go(`/search?q=${encodeURIComponent(q.trim())}`);
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[active] && open) go(results[active].url);
      else if (q.trim()) all();
    } else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div className="search" ref={wrap} role="search">
      <div className="search-box">
        <Search size={20} aria-hidden="true" />
        <input
          type="search" value={q} autoFocus={autoFocus} placeholder={placeholder} aria-label="البحث في الموقع"
          role="combobox" aria-expanded={open && q.length > 0} aria-controls={listId} aria-autocomplete="list"
          onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={onKey}
        />
        {q && <button className="icon-btn" style={{ width: 32, height: 32 }} aria-label="مسح البحث" onClick={() => setQ('')}><X size={17} /></button>}
      </div>
      {open && q.trim() && (
        <div className="search-results" id={listId} role="listbox">
          {results.length === 0 && <div className="search-item muted">لا توجد نتائج. جرّب كلمة أخرى بالعربية أو الإنجليزية.</div>}
          {results.map((r, i) => (
            <a key={r.url + i} href={r.url} role="option" aria-selected={i === active} className={`search-item ${i === active ? 'active' : ''}`}
              onMouseEnter={() => setActive(i)} onClick={(e) => { e.preventDefault(); go(r.url); }}>
              <div style={{ minWidth: 0 }}>
                <div className="t">{r.title}{r.sub && <span className="muted small"> · {r.sub}</span>}</div>
                <div className="d">{r.desc}</div>
              </div>
              <span className="badge k">{typeLabels[r.type]}</span>
            </a>
          ))}
          {results.length > 0 && <a className="search-all" href="/search" onClick={(e) => { e.preventDefault(); all(); }}>عرض كل النتائج</a>}
        </div>
      )}
    </div>
  );
}
