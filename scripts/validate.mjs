// يتحقق من سلامة الروابط الداخلية بين ملفات البيانات
import { skills } from '../src/data/skills/index.js';
import { tracks, roadmapNodes } from '../src/data/tracks/index.js';
import { languages } from '../src/data/languages.js';
import { majors } from '../src/data/majors.js';
import { quiz } from '../src/data/quiz.js';
import { sectors } from '../src/data/saudi.js';
import { projects } from '../src/data/projects.js';

const errs = [];
const T = new Set(tracks.map((t) => t && t.id));
const L = new Set(languages.map((l) => l.id));
const chkT = (id, where) => !T.has(id) && errs.push(`unknown track ${id} in ${where}`);
const chkRes = (arr, where) => (arr || []).forEach((r, i) => (!r || !r.u) && errs.push(`bad resource #${i} in ${where}`));

if (tracks.some((t) => !t)) errs.push('missing track in order list');
Object.entries(skills).forEach(([id, s]) => { chkRes(s.res, `skill ${id}`); ['name', 'en', 'def', 'why', 'ex'].forEach((f) => !s[f] && errs.push(`skill ${id} missing ${f}`)); if (s.track) chkT(s.track, `skill ${id}`); });
const used = new Set();
tracks.forEach((t) => {
  roadmapNodes(t).forEach((n) => { used.add(n.id); !skills[n.id] && errs.push(`unknown skill ${n.id} in ${t.id}`); });
  const ids = roadmapNodes(t).map((n) => n.id); const dup = ids.filter((x, i) => ids.indexOf(x) !== i); dup.length && errs.push(`dup nodes in ${t.id}: ${dup}`);
  t.related.forEach((r) => chkT(r, `related of ${t.id}`));
  t.languages.forEach((l) => !L.has(l) && errs.push(`unknown lang ${l} in ${t.id}`));
  chkRes(t.resources, `track ${t.id}`);
  ['beginner', 'intermediate', 'advanced'].forEach((lv) => !projects.find((p) => p.track === t.id && p.level === lv) && errs.push(`no ${lv} project for ${t.id}`));
});
Object.keys(skills).filter((k) => !used.has(k)).forEach((k) => console.log('note: unused skill', k));
languages.forEach((l) => { l.tracks.forEach((t) => chkT(t, `lang ${l.id}`)); chkRes(l.resources, `lang ${l.id}`); });
majors.forEach((m) => m.tracks.forEach((t) => chkT(t, `major ${m.id}`)));
quiz.forEach((q, i) => q.options.forEach((o) => Object.keys(o.w).forEach((t) => chkT(t, `quiz ${i}`))));
sectors.forEach((s) => s.tracks.forEach((t) => chkT(t, `sector ${s.id}`)));
projects.forEach((p) => chkT(p.track, `project ${p.id}`));
console.log(`tracks ${tracks.length}, skills ${Object.keys(skills).length}, langs ${languages.length}, projects ${projects.length}`);
console.log(errs.length ? errs.join('\n') : 'OK: no errors');
