import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Shell Application</h1>
        <p className={styles.description}>
          Main host application for microfrontend architecture
        </p>

        <div className={styles.grid}>
          <Link href="/payments" className={styles.card}>
            <h2>Payments UI &rarr;</h2>
            <p>View embedded Payments microfrontend</p>
          </Link>

          <Link href="/profile" className={styles.card}>
            <h2>Profile UI &rarr;</h2>
            <p>View embedded Profile microfrontend</p>
          </Link>

          <Link href="/offers" className={styles.card}>
            <h2>Offers UI &rarr;</h2>
            <p>View embedded Offers microfrontend</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
