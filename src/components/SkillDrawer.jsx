import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronRight, ChevronLeft, CheckCircle2, Clock, SkipForward, Circle, Target } from 'lucide-react';
import { skills } from '../data/skills/index.js';
import { tracks, roadmapNodes, kindLabels } from '../data/tracks/index.js';
import { ResourceList } from './common.jsx';

const statuses = [
  { id: 'none', label: 'لم أبدأ', icon: Circle },
  { id: 'learning', label: 'أتعلم حاليًا', icon: Clock },
  { id: 'done', label: 'مكتملة', icon: CheckCircle2 },
  { id: 'skip', label: 'تخطي', icon: SkipForward },
];

// اللوحة الجانبية لتفاصيل المهارة داخل الخارطة
export default function SkillDrawer({ track, skillId, kind, status = 'none', onStatus, onClose, onPrev, onNext }) {
  const s = skills[skillId];
  const closeRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  useEffect(() => { closeRef.current?.focus(); bodyRef.current?.scrollTo(0, 0); }, [skillId]);

  if (!s) return null;
  const otherTracks = tracks.filter((t) => t.id !== track.id && roadmapNodes(t).some((n) => n.id === skillId));
  const fullTrack = s.track && s.track !== track.id ? tracks.find((t) => t.id === s.track) : null;
  const kindCls = kind === 'core' ? 'badge-green' : kind === 'adv' ? 'badge-slate' : '';

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div className="drawer-head">
          <div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
              <span className={`badge ${kindCls}`}>مهارة {kindLabels[kind]}</span>
            </div>
            <h2 id="drawer-title">{s.name}</h2>
            <div className="en ltr">{s.en}</div>
          </div>
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="إغلاق"><X size={20} /></button>
        </div>

        <div className="drawer-body" ref={bodyRef}>
          <section>
            <h3>ما هي؟</h3>
            <p>{s.def}</p>
          </section>
          <section>
            <h3>لماذا تحتاجها؟</h3>
            <p>{s.why}</p>
            {kind === 'opt' && <p className="small muted" style={{ marginTop: 6 }}>هذه مهارة اختيارية: مفيدة لكن يمكنك تأجيلها أو تخطيها حسب أهدافك.</p>}
            {kind === 'adv' && <p className="small muted" style={{ marginTop: 6 }}>هذه مهارة متقدمة: ارجع إليها بعد إتقان المهارات الأساسية.</p>}
          </section>
          <section>
            <h3>ماذا تتعلم بالتحديد؟</h3>
            <ul className="list">{s.learn.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
          <section>
            <h3>مصادر التعلم</h3>
            <ResourceList items={s.res} />
          </section>
          <section>
            <h3 style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Target size={17} color="var(--primary)" aria-hidden="true" />تمرين تطبيقي</h3>
            <div className="exercise">{s.ex}</div>
          </section>
          {(fullTrack || otherTracks.length > 0) && (
            <section>
              <h3>تظهر أيضًا في</h3>
              {fullTrack && <p className="small" style={{ marginBottom: 8 }}>لهذه المهارة مسار كامل: <Link className="link" to={`/tracks/${fullTrack.id}`} onClick={onClose}>{fullTrack.name}</Link></p>}
              <div className="chips">
                {otherTracks.slice(0, 8).map((t) => <Link key={t.id} className="chip" to={`/tracks/${t.id}?node=${skillId}`} onClick={onClose}>{t.name}</Link>)}
              </div>
            </section>
          )}
        </div>

        <div className="drawer-foot">
          <div className="status-group" role="radiogroup" aria-label="حالة المهارة">
            {statuses.map((x) => (
              <button key={x.id} role="radio" aria-checked={status === x.id} className={`status-btn ${status === x.id ? `on ${x.id}` : ''}`} onClick={() => onStatus(x.id)}>
                <x.icon size={17} aria-hidden="true" />{x.label}
              </button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => onStatus(status === 'done' ? 'none' : 'done')}>
            <CheckCircle2 size={18} aria-hidden="true" />{status === 'done' ? 'إلغاء تحديدها كمكتملة' : 'تحديد المهارة كمكتملة'}
          </button>
          <div className="drawer-nav">
            <button className="btn btn-ghost btn-sm" onClick={onPrev} disabled={!onPrev}><ChevronRight size={16} aria-hidden="true" />السابقة</button>
            <button className="btn btn-ghost btn-sm" onClick={onNext} disabled={!onNext}>التالية<ChevronLeft size={16} aria-hidden="true" /></button>
          </div>
        </div>
      </aside>
    </>
  );
}
