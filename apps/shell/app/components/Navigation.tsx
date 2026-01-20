import Link from 'next/link';
import styles from './Navigation.module.css';

export default function Navigation() {
  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>
        Shell App
      </Link>
      <div className={styles.links}>
        <Link href="/" className={styles.link}>Home</Link>
        <Link href="/payments" className={styles.link}>Payments</Link>
        <Link href="/profile" className={styles.link}>Profile</Link>
        <Link href="/offers" className={styles.link}>Offers</Link>
      </div>
    </nav>
  );
}
