import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart2,
  Users,
  Settings,
  Zap,
} from 'lucide-react';
import styles from '@/components/layout/Sidebar.module.css';
import clsx from 'clsx';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Analytics', path: '/analytics', icon: BarChart2 },
  { label: 'Users', path: '/users', icon: Users },
  { label: 'Settings', path: '/settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <Zap size={20} />
        </div>
        <span className={styles.logoText}>Nexus</span>
      </div>

      <nav className={styles.nav}>
        <p className={styles.navLabel}>Main Menu</p>
        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  clsx(styles.navLink, isActive && styles.navLinkActive)
                }
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.footer}>
        <div className={styles.avatar}>JD</div>
        <div className={styles.userInfo}>
          <p className={styles.userName}>John Doe</p>
          <p className={styles.userRole}>Administrator</p>
        </div>
      </div>
    </aside>
  );
}
