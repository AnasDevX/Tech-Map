import { tracks, roadmapNodes } from '../data/tracks/index.js';
import { skills } from '../data/skills/index.js';
import { languages, langTypes } from '../data/languages.js';
import { majors } from '../data/majors.js';
import { projects } from '../data/projects.js';

// توحيد الحروف العربية للبحث: إزالة التشكيل وتوحيد الألف والتاء المربوطة والياء
export function normalize(str = '') {
  return String(str)
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export const typeLabels = { track: 'مسار', language: 'لغة', major: 'تخصص', skill: 'مهارة', project: 'مشروع' };

// أول مسار تظهر فيه المهارة (لفتحها داخل خارطته)
const skillHome = {};
tracks.forEach((t) => roadmapNodes(t).forEach((n) => { if (!skillHome[n.id]) skillHome[n.id] = t.id; }));

const items = [
  ...tracks.map((t) => ({ type: 'track', title: t.name, sub: t.en, desc: t.summary, url: `/tracks/${t.id}`, extra: [t.what, ...t.tools, ...t.jobs].join(' ') })),
  ...languages.map((l) => ({ type: 'language', title: l.name, sub: langTypes[l.type], desc: l.summary, url: `/languages/${l.id}`, extra: l.uses.join(' ') })),
  ...majors.map((m) => ({ type: 'major', title: m.name, sub: `${m.en} (${m.abbr})`, desc: m.nature, url: `/majors/${m.id}`, extra: m.courses.join(' ') })),
  ...Object.entries(skills).map(([id, s]) => ({ type: 'skill', title: s.name, sub: s.en, desc: s.def, url: `/tracks/${skillHome[id]}?node=${id}`, extra: s.learn.join(' ') })),
  ...projects.map((p) => ({ type: 'project', title: p.name, sub: tracks.find((t) => t.id === p.track)?.name, desc: p.idea, url: `/projects?track=${p.track}&open=${p.id}`, extra: p.tech.join(' ') })),
].map((it) => ({ ...it, _t: normalize(`${it.title} ${it.sub || ''}`), _d: normalize(`${it.desc} ${it.extra}`) }));

const typeWeight = { track: 6, language: 5, major: 3, skill: 2, project: 1 };

export function search(query, limit = 30) {
  const q = normalize(query);
  if (q.length < 1) return [];
  const words = q.split(' ').filter(Boolean);
  const out = [];
  for (const it of items) {
    let score = 0;
    if (it._t === q) score += 100;
    else if (it._t.startsWith(q)) score += 60;
    else if (it._t.includes(q)) score += 40;
    else if (words.every((w) => it._t.includes(w))) score += 30;
    else if (words.every((w) => it._t.includes(w) || it._d.includes(w))) score += 10;
    else continue;
    if (q.length < 2 && score < 40) continue;
    out.push({ ...it, score: score + typeWeight[it.type] });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, limit);
}
