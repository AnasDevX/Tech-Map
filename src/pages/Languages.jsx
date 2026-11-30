import { useState } from 'react';
import { Link } from 'react-router-dom';
import { languages, langTypes } from '../data/languages.js';
import { LangLogo, useTitle } from '../components/common.jsx';

export default function Languages() {
  useTitle('اللغات البرمجية');
  const [type, setType] = useState('all');
  const list = languages.filter((l) => type === 'all' || l.type === type);

  return (
    <div className="container page">
      <div className="page-head">
        <h1>اللغات البرمجية</h1>
        <p>اضغط على أي لغة لتعرف استخدامها ومن أين تبدأ فيها.</p>
      </div>

      <div className="chips" role="group" aria-label="تصفية حسب التصنيف" style={{ marginBottom: 20 }}>
        <button className={`chip ${type === 'all' ? 'active' : ''}`} onClick={() => setType('all')}>الكل</button>
        {Object.entries(langTypes).map(([k, v]) => <button key={k} className={`chip ${type === k ? 'active' : ''}`} onClick={() => setType(k)}>{v}</button>)}
      </div>

      <div className="grid grid-4">
        {list.map((l) => (
          <Link key={l.id} to={`/languages/${l.id}`} className="lang-card">
            <div className="lang-card-top">
              <LangLogo lang={l} />
              <div>
                <h3>{l.name}</h3>
                <span className="small muted">{langTypes[l.type]}</span>
              </div>
            </div>
            <p>{l.uses.slice(0, 3).join('، ')}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
