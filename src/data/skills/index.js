import foundations from './foundations.js';
import web from './web.js';
import aiData from './ai-data.js';
import infraOther from './infra-other.js';

// مكتبة المهارات الموحدة: تُعرّف المهارة مرة واحدة وتُستخدم في أكثر من خارطة
export const skills = { ...foundations, ...web, ...aiData, ...infraOther };
export const getSkill = (id) => skills[id];
