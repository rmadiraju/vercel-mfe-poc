import styles from './page.module.css';

export default function OffersPage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Offers UI</h1>
        <p className={styles.description}>
          Discover exclusive offers and deals
        </p>

        <div className={styles.grid}>
          <div className={styles.offerCard}>
            <div className={styles.badge}>New</div>
            <h2>Summer Sale</h2>
            <p className={styles.discount}>50% OFF</p>
            <p className={styles.description}>
              Get 50% off on all summer collections
            </p>
            <button className={styles.button}>Claim Offer</button>
          </div>

          <div className={styles.offerCard}>
            <div className={styles.badge}>Popular</div>
            <h2>Free Shipping</h2>
            <p className={styles.discount}>FREE</p>
            <p className={styles.description}>
              Free shipping on orders over $100
            </p>
            <button className={styles.button}>Claim Offer</button>
          </div>

          <div className={styles.offerCard}>
            <div className={styles.badge}>Limited</div>
            <h2>Flash Deal</h2>
            <p className={styles.discount}>30% OFF</p>
            <p className={styles.description}>
              Limited time offer - ends in 24 hours
            </p>
            <button className={styles.button}>Claim Offer</button>
          </div>
        </div>
      </div>
    </main>
  );
}
