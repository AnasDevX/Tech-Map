import aiTracks from './ai.js';
import { dataTracks, devTracks } from './data-dev.js';
import { infraTracks, designTracks } from './infra-design.js';

// مجموعات المسارات الرئيسية (لتقليل التشتت)
export const groups = [
  { id: 'ai', name: 'الذكاء الاصطناعي', desc: 'نماذج تتعلم وتفهم وتولد' },
  { id: 'data', name: 'البيانات', desc: 'تحليل البيانات وبناء أنظمتها' },
  { id: 'dev', name: 'تطوير البرمجيات', desc: 'المواقع والتطبيقات والألعاب وجودتها' },
  { id: 'infra', name: 'البنية التحتية والأمن', desc: 'الشبكات والسحابة والحماية والأجهزة' },
  { id: 'design', name: 'التصميم والإنتاجية', desc: 'تجربة المستخدم والأتمتة والبرمجة الذكية' },
];

// ترتيب المسارات كما في القائمة الرسمية
const order = ['ai', 'machine-learning', 'deep-learning', 'computer-vision', 'generative-ai', 'ai-agents', 'cybersecurity', 'frontend', 'backend', 'fullstack', 'data-analytics', 'data-science', 'data-engineering', 'mobile', 'cloud', 'software-engineering', 'game-dev', 'networking', 'iot', 'ui-ux', 'devops', 'software-testing', 'automation', 'vibe-coding'];

const all = [...aiTracks, ...dataTracks, ...devTracks, ...infraTracks, ...designTracks];
export const tracks = order.map((id) => all.find((t) => t.id === id));
export const getTrack = (id) => tracks.find((t) => t.id === id);

// تحويل عقدة الخارطة إلى صيغة موحدة
export const normNode = (n) => (typeof n === 'string' ? { id: n, k: 'core' } : n);

// جميع عقد خارطة مسار (مرتبة) مع نوعها
export function roadmapNodes(track) {
  const out = [];
  track.roadmap.forEach((st) => {
    if (st.choose) st.options.forEach((o) => out.push(normNode(o)));
    else {
      out.push(normNode(st.main));
      (st.side || []).forEach((s) => out.push(normNode(s)));
    }
  });
  return out;
}

export const levelLabels = { high: 'مناسب للمبتدئين', mid: 'مناسب مع بعض التحضير', low: 'يحتاج أساسًا مسبقًا' };
export const kindLabels = { core: 'أساسية', opt: 'اختيارية', adv: 'متقدمة' };
