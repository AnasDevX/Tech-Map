import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { tracks, roadmapNodes } from '../data/tracks/index.js';

// كل بيانات المستخدم تُحفظ محليًا في المتصفح (LocalStorage) دون أي تسجيل دخول
const KEY = 'techmap:v1';
const empty = { progress: {}, favorites: [], savedProjects: [], last: null, langSteps: {}, quiz: null };

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

const Ctx = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* التخزين غير متاح */ }
  }, [state]);

  // مزامنة بين التبويبات المفتوحة
  useEffect(() => {
    const onStorage = (e) => e.key === KEY && setState(load());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setStatus = useCallback((trackId, skillId, status) => {
    setState((s) => {
      const tp = { ...(s.progress[trackId] || {}) };
      if (status === 'none') delete tp[skillId]; else tp[skillId] = status;
      return { ...s, progress: { ...s.progress, [trackId]: tp }, last: { trackId, skillId, at: Date.now() } };
    });
  }, []);

  const visit = useCallback((trackId, skillId) => {
    setState((s) => ({ ...s, last: { trackId, skillId, at: Date.now() } }));
  }, []);

  const toggleIn = (field) => (id) => setState((s) => ({
    ...s, [field]: s[field].includes(id) ? s[field].filter((x) => x !== id) : [...s[field], id],
  }));
  const toggleFavorite = useCallback(toggleIn('favorites'), []);
  const toggleProject = useCallback(toggleIn('savedProjects'), []);

  const toggleLangStep = useCallback((langId, idx) => {
    setState((s) => {
      const cur = s.langSteps[langId] || [];
      const next = cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx];
      return { ...s, langSteps: { ...s.langSteps, [langId]: next } };
    });
  }, []);

  const saveQuiz = useCallback((result) => setState((s) => ({ ...s, quiz: result })), []);
  const resetTrack = useCallback((trackId) => setState((s) => {
    const progress = { ...s.progress };
    delete progress[trackId];
    return { ...s, progress, last: s.last?.trackId === trackId ? null : s.last };
  }), []);
  const resetAll = useCallback(() => setState(empty), []);

  const value = useMemo(() => ({
    ...state, setStatus, visit, toggleFavorite, toggleProject, toggleLangStep, saveQuiz, resetTrack, resetAll,
  }), [state, setStatus, visit, toggleFavorite, toggleProject, toggleLangStep, saveQuiz, resetTrack, resetAll]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useProgress = () => useContext(Ctx);

// إحصاءات التقدم في مسار: المهارات المتخطاة لا تُحسب ضمن المطلوب
export function trackStats(track, progressMap = {}) {
  const nodes = roadmapNodes(track);
  let done = 0, learning = 0, skip = 0;
  nodes.forEach((n) => {
    const st = progressMap[n.id];
    if (st === 'done') done++;
    else if (st === 'learning') learning++;
    else if (st === 'skip') skip++;
  });
  const total = nodes.length - skip;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return { total: nodes.length, required: total, done, learning, skip, pct, started: done + learning + skip > 0 };
}

export const useTrackStats = (trackId) => {
  const { progress } = useProgress();
  const track = tracks.find((t) => t.id === trackId);
  return trackStats(track, progress[trackId]);
};
