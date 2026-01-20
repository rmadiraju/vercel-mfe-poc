import styles from './page.module.css';

export default function PaymentsPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Payments UI</h1>
        <p className={styles.description}>
          Manage your payments and transactions
        </p>

        <div className={styles.content}>
          <div className={styles.card}>
            <h2>Payment Methods</h2>
            <p>Credit Card •••• 1234</p>
            <p>PayPal: user@example.com</p>
          </div>

          <div className={styles.card}>
            <h2>Recent Transactions</h2>
            <ul className={styles.list}>
              <li>Transaction #001 - $99.99</li>
              <li>Transaction #002 - $49.50</li>
              <li>Transaction #003 - $199.00</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h2>Quick Actions</h2>
            <button className={styles.button}>Add Payment Method</button>
            <button className={styles.button}>View All Transactions</button>
          </div>
        </div>
      </div>
    </main>
  );
}
