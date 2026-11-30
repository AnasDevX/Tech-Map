import { Link, useParams } from 'react-router-dom';
import { Info, BookOpen, Wrench, Briefcase, Scale, Plus, Route } from 'lucide-react';
import { majors, getMajor } from '../data/majors.js';
import { tracks } from '../data/tracks/index.js';
import { Crumbs, TrackChips, useTitle } from '../components/common.jsx';
import NotFound from './NotFound.jsx';

const Disclaimer = () => (
  <div className="notice">
    <Info size={17} aria-hidden="true" />
    <span>الخطط الدراسية تختلف بين الجامعات السعودية في أسماء المواد وترتيبها وعددها. المواد المذكورة هنا شائعة في هذه التخصصات، وللاطلاع على الخطة الدقيقة راجع الدليل الأكاديمي المنشور في موقع جامعتك.</span>
  </div>
);

export function Majors() {
  useTitle('تخصصات الحاسب');
  return (
    <div className="container page">
      <div className="page-head">
        <h1>تخصصات الحاسب الجامعية</h1>
        <p>دليل مختصر يساعدك على فهم تخصصك أو اختياره: طبيعته، مواده الشائعة، وإلى أين يمكن أن يأخذك.</p>
      </div>
      <Disclaimer />
      <div className="grid grid-4" style={{ marginTop: 22 }}>
        {majors.map((m) => (
          <Link key={m.id} to={`/majors/${m.id}`} className="major-card">
            <span className="major-abbr">{m.abbr} · {m.en}</span>
            <h3>{m.name}</h3>
            <p>{m.nature}</p>
          </Link>
        ))}
      </div>

      <div className="section">
        <div className="section-head"><div><h2>مقارنة سريعة</h2><p>بماذا يتميز كل تخصص عن غيره؟</p></div></div>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th scope="col">التخصص</th><th scope="col">الفرق عن التخصصات الأخرى</th><th scope="col">أقرب المسارات المهنية</th></tr></thead>
            <tbody>
              {majors.map((m) => (
                <tr key={m.id}>
                  <th scope="row"><Link className="link" to={`/majors/${m.id}`}>{m.name}</Link></th>
                  <td>{m.diff}</td>
                  <td><div className="chips">{m.tracks.slice(0, 3).map((id) => <Link key={id} className="chip" to={`/tracks/${id}`}>{tracks.find((t) => t.id === id).name}</Link>)}</div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function MajorPage() {
  const { id } = useParams();
  const m = getMajor(id);
  useTitle(m?.name);
  if (!m) return <NotFound />;
  return (
    <div className="container page">
      <Crumbs items={[{ to: '/', label: 'الرئيسية' }, { to: '/majors', label: 'تخصصات الحاسب' }, { label: m.name }]} />
      <div className="page-head">
        <span className="major-abbr">{m.abbr} · {m.en}</span>
        <h1>{m.name}</h1>
        <p>{m.nature}</p>
      </div>
      <div className="overview-grid">
        <div className="card">
          <h3><BookOpen size={18} aria-hidden="true" />أبرز المواد الدراسية الشائعة</h3>
          <ul className="list">{m.courses.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="card">
          <h3><Wrench size={18} aria-hidden="true" />المهارات المكتسبة</h3>
          <ul className="list">{m.skills.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="card">
          <h3><Briefcase size={18} aria-hidden="true" />الوظائف الممكنة</h3>
          <ul className="list">{m.jobs.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="card">
          <h3><Plus size={18} aria-hidden="true" />ماذا تتعلم بجانب الجامعة؟</h3>
          <ul className="list">{m.beside.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="card wide">
          <h3><Route size={18} aria-hidden="true" />المسارات المهنية المناسبة</h3>
          <TrackChips ids={m.tracks} tracks={tracks} />
        </div>
        <div className="card wide">
          <h3><Scale size={18} aria-hidden="true" />الفرق بينه وبين التخصصات الأخرى</h3>
          <p style={{ color: 'var(--text-2)' }}>{m.diff}</p>
        </div>
      </div>
      <div style={{ marginTop: 22 }}><Disclaimer /></div>
      <div className="section">
        <div className="section-head"><h2>تخصصات أخرى</h2></div>
        <div className="chips">{majors.filter((x) => x.id !== m.id).map((x) => <Link key={x.id} className="chip" to={`/majors/${x.id}`}>{x.name}</Link>)}</div>
      </div>
    </div>
  );
}
