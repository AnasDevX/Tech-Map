import { Link } from 'react-router-dom';
import { useTitle } from '../components/common.jsx';

export default function NotFound() {
  useTitle('الصفحة غير موجودة');
  return (
    <div className="container page">
      <div className="empty">
        <h3>الصفحة غير موجودة</h3>
        <p>ربما تغير الرابط أو كُتب بشكل خاطئ.</p>
        <Link to="/" className="btn btn-primary">العودة للرئيسية</Link>
      </div>
    </div>
  );
}
