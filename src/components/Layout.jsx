import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Map, Menu, X, Compass } from 'lucide-react';

// كل الصفحات المهمة على بعد ضغطة واحدة من أي مكان
export const navItems = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/tracks', label: 'المسارات التقنية' },
  { to: '/languages', label: 'اللغات البرمجية' },
  { to: '/majors', label: 'تخصصات الحاسب' },
  { to: '/projects', label: 'المشاريع' },
  { to: '/saudi', label: 'سوق العمل' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => { setOpen(false); }, [loc.pathname]);

  return (
    <header className="header">
      <div className="container">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="خريطة التقنية مع أنس - الرئيسية">
            <span className="brand-mark"><Map size={17} aria-hidden="true" /></span>
            <span>خريطة التقنية <span className="brand-with">مع أنس</span></span>
          </Link>
          <nav className="nav" aria-label="التنقل الرئيسي">
            {navItems.map((m) => <NavLink key={m.to} to={m.to} end={m.end} className="nav-link">{m.label}</NavLink>)}
          </nav>
          <div className="header-actions">
            <Link to="/quiz" className="btn btn-primary btn-sm quiz-cta"><Compass size={16} aria-hidden="true" />اكتشف مسارك</Link>
            <button className="icon-btn menu-btn" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="القائمة">
            {navItems.map((m) => <NavLink key={m.to} to={m.to} end={m.end}>{m.label}</NavLink>)}
            <NavLink to="/quiz">اكتشف مسارك</NavLink>
            <NavLink to="/compare">مقارنة المسارات</NavLink>
          </nav>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: 'var(--text)' }}>خريطة التقنية مع أنس</strong>
          <p>دليل مبسط لطلاب الحاسب والمبتدئين.</p>
        </div>
        <nav className="footer-links" aria-label="روابط التذييل">
          {[...navItems.slice(1), { to: '/quiz', label: 'اكتشف مسارك' }, { to: '/compare', label: 'مقارنة المسارات' }].map((m) => <Link key={m.to} to={m.to}>{m.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
