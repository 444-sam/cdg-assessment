import { Link, useLocation } from 'react-router-dom';
import { Car, ListChecks, HelpCircle } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar py-4 bg-white border-b border-gray-100">
      <div className="flex items-center justify-between px-10">
        <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-widest uppercase">
          <Car size={28} className="text-primary" />
          <span>AutoMate</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className={`nav-link flex items-center gap-1 ${isActive('/')}`}>
            <Car size={18} />
            <span className="text-[13px] font-black">BROWSE</span>
          </Link>
          <Link to="/wizard" className={`nav-link flex items-center gap-1 ${isActive('/wizard')}`}>
            <HelpCircle size={18} />
            <span className="text-[13px] font-black">HELP ME CHOOSE</span>
          </Link>
          <Link to="/shortlist" className={`nav-link flex items-center gap-1 ${isActive('/shortlist')}`}>
            <ListChecks size={18} />
            <span className="text-[13px] font-black">SHORTLIST</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
