import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info, RotateCcw } from 'lucide-react';
import { quiz } from '../data/quiz.js';
import { tracks, roadmapNodes } from '../data/tracks/index.js';
import { skills } from '../data/skills/index.js';
import { useProgress } from '../store/progress.jsx';
import { Icon } from '../lib/icons.jsx';
import { ProgressBar, useTitle } from '../components/common.jsx';

// أقصى درجة ممكنة لكل مسار (لموازنة المسارات التي تظهر في أسئلة أكثر)
const maxScore = {};
quiz.forEach((q) => {
  const best = {};
  q.options.forEach((o) => Object.entries(o.w).forEach(([t, w]) => { best[t] = Math.max(best[t] || 0, w); }));
  Object.entries(best).forEach(([t, w]) => { maxScore[t] = (maxScore[t] || 0) + w; });
});

function compute(answers) {
  const score = {}, why = {};
  answers.forEach((ai, qi) => {
    const o = quiz[qi].options[ai];
    Object.entries(o.w).forEach(([t, w]) => {
      score[t] = (score[t] || 0) + w;
      (why[t] = why[t] || []).push({ trait: o.trait, w });
    });
  });
  return Object.keys(score)
    .map((t) => ({ id: t, value: score[t] / Math.sqrt(maxScore[t]), reasons: why[t].sort((a, b) => b.w - a.w).slice(0, 3).map((x) => x.trait) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);
}

export default function Quiz() {
  useTitle('اكتشف مسارك');
  const { quiz: saved, saveQuiz } = useProgress();
  const [step, setStep] = useState(saved ? quiz.length : -1);
  const [answers, setAnswers] = useState(saved?.answers || []);

  const restart = () => { setAnswers([]); setStep(0); };
  const choose = (i) => {
    const next = [...answers];
    next[step] = i;
    setAnswers(next);
  };
  const forward = () => {
    if (step === quiz.length - 1) { saveQuiz({ answers, at: Date.now() }); }
    setStep(step + 1);
  };

  if (step === -1) {
    return (
      <div className="container page quiz">
        <div className="page-head">
          <h1>اكتشف مسارك المناسب</h1>
          <p>10 أسئلة قصيرة عن اهتماماتك وطريقة عملك المفضلة، دون أي أسئلة تقنية. تستغرق دقيقتين تقريبًا.</p>
        </div>
        <div className="notice" style={{ marginBottom: 22 }}><Info size={17} aria-hidden="true" /><span>النتيجة استرشادية لمساعدتك على الاستكشاف، وليست تقييمًا علميًا لقدراتك أو حكمًا نهائيًا على ما يناسبك.</span></div>
        <button className="btn btn-primary" onClick={() => setStep(0)}>ابدأ الاختبار <ArrowLeft size={17} aria-hidden="true" /></button>
      </div>
    );
  }

  if (step >= quiz.length) {
    const results = compute(answers);
    return (
      <div className="container page quiz">
        <div className="page-head">
          <h1>المسارات الأقرب لاهتماماتك</h1>
          <p>بناءً على إجاباتك، هذه أفضل ثلاثة مسارات للبدء باستكشافها.</p>
        </div>
        <div className="notice" style={{ marginBottom: 22 }}><Info size={17} aria-hidden="true" /><span>النتيجة استرشادية وليست تقييمًا علميًا لقدراتك. جرّب أول مرحلتين في الخارطة، فالتجربة أصدق من أي اختبار.</span></div>
        <div className="grid">
          {results.map((r, i) => {
            const t = tracks.find((x) => x.id === r.id);
            const start = roadmapNodes(t).filter((n) => n.k === 'core').slice(0, 3);
            return (
              <div key={r.id} className={`result-card ${i === 0 ? 'first' : ''}`}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span className="result-rank">{i + 1}</span>
                  <span className="track-icon"><Icon name={t.icon} /></span>
                  <div><h2 style={{ fontSize: '1.15rem' }}>{t.name}</h2><div className="small muted ltr" style={{ textAlign: 'right' }}>{t.en}</div></div>
                </div>
                <p style={{ color: 'var(--text-2)' }}>{t.summary}</p>
                <div>
                  <h3 style={{ fontSize: '0.92rem', marginBottom: 6 }}>لماذا رشحناه لك؟</h3>
                  <ul className="list">{r.reasons.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <div>
                  <h3 style={{ fontSize: '0.92rem', marginBottom: 6 }}>ابدأ بهذه المهارات</h3>
                  <div className="chips">{start.map((n) => <Link key={n.id} className="chip" to={`/tracks/${t.id}?node=${n.id}`}>{skills[n.id].name}</Link>)}</div>
                </div>
                <div><Link className="btn btn-primary" to={`/tracks/${t.id}`}>انتقل إلى خارطة التعلم <ArrowLeft size={17} aria-hidden="true" /></Link></div>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
          <button className="btn btn-outline" onClick={restart}><RotateCcw size={16} aria-hidden="true" />أعد الاختبار</button>
          <Link className="btn btn-ghost" to={`/compare?t=${results.map((r) => r.id).join(',')}`}>قارن بين هذه المسارات</Link>
        </div>
      </div>
    );
  }

  const q = quiz[step];
  return (
    <div className="container page quiz">
      <div className="small muted" style={{ marginBottom: 8 }}>السؤال {step + 1} من {quiz.length}</div>
      <ProgressBar pct={Math.round((step / quiz.length) * 100)} label="تقدم الاختبار" />
      <h1 className="quiz-q">{q.q}</h1>
      <div className="quiz-options" role="radiogroup" aria-label={q.q}>
        {q.options.map((o, i) => (
          <button key={o.text} role="radio" aria-checked={answers[step] === i} className={`quiz-opt ${answers[step] === i ? 'on' : ''}`} onClick={() => choose(i)}>
            <span className="radio" />{o.text}
          </button>
        ))}
      </div>
      <div className="quiz-nav">
        <button className="btn btn-ghost" onClick={() => setStep(step - 1)} disabled={step === 0}><ArrowRight size={17} aria-hidden="true" />السابق</button>
        <button className="btn btn-primary" onClick={forward} disabled={answers[step] == null}>{step === quiz.length - 1 ? 'اعرض النتيجة' : 'التالي'}<ArrowLeft size={17} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
