import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, SkipForward, Circle } from 'lucide-react';
import { skills } from '../data/skills/index.js';
import { normNode, kindLabels } from '../data/tracks/index.js';

const DESKTOP = '(min-width: 861px)';

export const statusIcon = (st, size = 16) => {
  if (st === 'done') return <CheckCircle2 size={size} aria-hidden="true" />;
  if (st === 'learning') return <Clock size={size} aria-hidden="true" />;
  if (st === 'skip') return <SkipForward size={size} aria-hidden="true" />;
  return <Circle size={size - 2} aria-hidden="true" />;
};
export const statusLabels = { none: 'لم أبدأ', learning: 'أتعلم حاليًا', done: 'مكتملة', skip: 'تخطيت المهارة' };

function Node({ node, main, status = 'none', selected, onSelect }) {
  const s = skills[node.id];
  return (
    <button
      type="button" data-nk={node.id}
      className={`node ${main ? 'main' : ''} ${node.k} s-${status} ${selected ? 'is-selected' : ''}`}
      onClick={() => onSelect(node.id, node.k)}
      aria-label={`${s.name}، ${kindLabels[node.k]}، الحالة: ${statusLabels[status]}`}
    >
      <span className="ni">{statusIcon(status)}</span>
      <span className="nl">{s.name}{s.en && s.en !== s.name && <span className="ne">{s.en}</span>}</span>
      {node.k !== 'core' && <span className="tag">{kindLabels[node.k]}</span>}
    </button>
  );
}

// يبني قائمة الوصلات: من العقدة الرئيسية لفروعها، ومن كل مرحلة للمرحلة التالية
function buildEdges(stages) {
  const edges = [];
  const heads = (st) => (st.choose ? st.options.map((o) => normNode(o).id) : [normNode(st.main).id]);
  stages.forEach((st, i) => {
    if (!st.choose) {
      const m = normNode(st.main);
      (st.side || []).map(normNode).forEach((s) => edges.push({ from: m.id, to: s.id, type: 'side', dashed: s.k !== 'core' }));
    }
    const next = stages[i + 1];
    if (next) heads(st).forEach((f) => heads(next).forEach((t) => edges.push({ from: f, to: t, type: 'seq' })));
  });
  return edges;
}

export default function Roadmap({ track, progressMap = {}, selectedId, onSelect }) {
  const ref = useRef(null);
  const [paths, setPaths] = useState([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const stages = track.roadmap;

  const draw = useCallback(() => {
    const c = ref.current;
    if (!c) return;
    if (!window.matchMedia(DESKTOP).matches) { setPaths([]); return; }
    const cr = c.getBoundingClientRect();
    const box = (id) => {
      const el = c.querySelector(`[data-nk="${id}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { l: r.left - cr.left, r: r.right - cr.left, t: r.top - cr.top, b: r.bottom - cr.top, cx: r.left - cr.left + r.width / 2, cy: r.top - cr.top + r.height / 2 };
    };
    const out = [];
    buildEdges(stages).forEach((e, i) => {
      const a = box(e.from), b = box(e.to);
      if (!a || !b) return;
      let d;
      if (e.type === 'side') {
        const toLeft = b.cx < a.cx;
        const sx = toLeft ? a.l : a.r, ex = toLeft ? b.r : b.l;
        const mx = (sx + ex) / 2;
        d = `M ${sx} ${a.cy} C ${mx} ${a.cy}, ${mx} ${b.cy}, ${ex} ${b.cy}`;
      } else {
        const sy = a.b, ey = b.t - 3, my = (sy + ey) / 2;
        d = `M ${a.cx} ${sy} C ${a.cx} ${my}, ${b.cx} ${my}, ${b.cx} ${ey}`;
      }
      out.push({ key: i, d, ...e });
    });
    setSize({ w: c.offsetWidth, h: c.offsetHeight });
    setPaths(out);
  }, [stages]);

  useLayoutEffect(() => {
    draw();
    const ro = new ResizeObserver(() => draw());
    if (ref.current) ro.observe(ref.current);
    document.fonts?.ready.then(draw);
    window.addEventListener('resize', draw);
    return () => { ro.disconnect(); window.removeEventListener('resize', draw); };
  }, [draw]);

  const st = (id) => progressMap[id] || 'none';
  const renderNode = (n, main) => <Node key={n.id} node={n} main={main} status={st(n.id)} selected={selectedId === n.id} onSelect={onSelect} />;

  return (
    <div className="roadmap" ref={ref}>
      <svg className="rm-svg" width={size.w} height={size.h} aria-hidden="true">
        <defs>
          <marker id="rm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
          </marker>
        </defs>
        {paths.map((p) => p.type === 'seq'
          ? <path key={p.key} d={p.d} stroke="var(--primary)" strokeWidth="2" markerEnd="url(#rm-arrow)" />
          : <path key={p.key} d={p.d} stroke="#9aa39d" strokeWidth="1.5" strokeDasharray={p.dashed ? '5 4' : undefined} />)}
      </svg>

      {stages.map((stage, i) => {
        if (stage.choose) {
          return (
            <div className="rm-stage" key={i}>
              <div className="rm-choice">
                <span className="rm-choice-title">{stage.choose}</span>
                <div className="rm-choice-row">{stage.options.map(normNode).map((n) => renderNode(n, false))}</div>
              </div>
            </div>
          );
        }
        const side = (stage.side || []).map(normNode);
        const right = side.filter((_, j) => j % 2 === 0);
        const left = side.filter((_, j) => j % 2 === 1);
        return (
          <div className="rm-stage" key={i}>
            <div className="rm-col right">{right.map((n) => renderNode(n, false))}</div>
            <div className="rm-col center">{renderNode(normNode(stage.main), true)}</div>
            <div className="rm-col left">{left.map((n) => renderNode(n, false))}</div>
          </div>
        );
      })}
    </div>
  );
}
