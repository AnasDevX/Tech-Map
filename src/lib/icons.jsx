import {
  Brain, Cpu, Network, Eye, Sparkles, Bot, ShieldCheck, LayoutTemplate, Server, Layers, BarChart3, FlaskConical,
  Database, Smartphone, Cloud, Code, Gamepad2, Router, Wifi, Palette, Infinity as InfinityIcon, Bug, Workflow, Wand2,
  HeartPulse, Landmark, GraduationCap, Plane, Building2, ShoppingCart, Factory, Truck, Circle,
} from 'lucide-react';

// أيقونات المسارات والقطاعات حسب الاسم المخزن في البيانات
const map = {
  Brain, Cpu, Network, Eye, Sparkles, Bot, ShieldCheck, LayoutTemplate, Server, Layers, BarChart3, FlaskConical,
  Database, Smartphone, Cloud, Code, Gamepad2, Router, Wifi, Palette, Infinity: InfinityIcon, Bug, Workflow, Wand2,
  HeartPulse, Landmark, GraduationCap, Plane, Building2, ShoppingCart, Factory, Truck,
};

export function Icon({ name, size = 20, ...rest }) {
  const C = map[name] || Circle;
  return <C size={size} strokeWidth={1.8} aria-hidden="true" {...rest} />;
}
