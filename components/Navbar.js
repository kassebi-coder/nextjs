import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const router = useRouter();

  const isActive = (path) => {
    return router.pathname === path ? 'active' : '';
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles['navbar-container']}>
        <div className={styles['navbar-brand']}>
          <Link href="/">Portfolio</Link>
        </div>
        <ul className={styles['nav-links']}>
          <li>
            <Link href="/" className={isActive('/')}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className={isActive('/about')}>
              About
            </Link>
          </li>
          <li>
            <Link href="/projects" className={isActive('/projects')}>
              Projects
            </Link>
          </li>
          <li>
            <Link href="/contact" className={isActive('/contact')}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
