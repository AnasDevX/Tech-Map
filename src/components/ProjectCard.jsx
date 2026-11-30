import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ChevronDown } from 'lucide-react';
import { levels } from '../data/projects.js';
import { getTrack } from '../data/tracks/index.js';
import { useProgress } from '../store/progress.jsx';

const levelCls = { beginner: 'badge-green', intermediate: 'badge-amber', advanced: 'badge-slate' };

export default function ProjectCard({ project: p, showTrack = true, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const { savedProjects, toggleProject } = useProgress();
  const saved = savedProjects.includes(p.id);
  const track = getTrack(p.track);
  const ref = useRef(null);

  useEffect(() => {
    if (defaultOpen) ref.current?.scrollIntoView({ block: 'center' });
  }, [defaultOpen]);

  return (
    <article className="project" ref={ref} id={p.id}>
      <div className="project-head">
        <div className="grow">
          <h3>{p.name}</h3>
          <p>{p.idea}</p>
          <div className="project-meta">
            <span className={`badge ${levelCls[p.level]}`}>{levels[p.level]}</span>
            {showTrack && <Link to={`/tracks/${track.id}`} className="badge">{track.name}</Link>}
          </div>
        </div>
        <div className="project-actions">
          <button className={`icon-btn save-btn ${saved ? 'on' : ''}`} onClick={() => toggleProject(p.id)} aria-pressed={saved} aria-label={saved ? 'إزالة من المحفوظات' : 'حفظ المشروع'} title={saved ? 'محفوظ' : 'حفظ'}>
            <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <button className="icon-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'إخفاء التفاصيل' : 'عرض التفاصيل'}>
            <ChevronDown size={19} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
          </button>
        </div>
      </div>
      {open && (
        <div className="project-body">
          <div><h4>المشكلة التي يحلها</h4><p>{p.problem}</p></div>
          <div><h4>التقنيات المستخدمة</h4><div className="chips">{p.tech.map((x) => <span key={x} className="chip">{x}</span>)}</div></div>
          <div><h4>المهارات التي تطبقها</h4><div className="chips">{p.skills.map((x) => <span key={x} className="chip">{x}</span>)}</div></div>
          <div><h4>خطوات التنفيذ الرئيسية</h4><ol className="steps">{p.steps.map((x) => <li key={x}>{x}</li>)}</ol></div>
        </div>
      )}
    </article>
  );
}
