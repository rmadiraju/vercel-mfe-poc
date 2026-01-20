import styles from './page.module.css';

export default function ProfilePage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Profile UI</h1>
        <p className={styles.description}>
          Manage your profile and account settings
        </p>

        <div className={styles.content}>
          <div className={styles.profileCard}>
            <div className={styles.avatar}>
              <span>JD</span>
            </div>
            <h2>John Doe</h2>
            <p className={styles.email}>john.doe@example.com</p>
          </div>

          <div className={styles.card}>
            <h3>Personal Information</h3>
            <div className={styles.infoRow}>
              <span className={styles.label}>Full Name:</span>
              <span>John Doe</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Email:</span>
              <span>john.doe@example.com</span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.label}>Phone:</span>
              <span>+1 (555) 123-4567</span>
            </div>
          </div>

          <div className={styles.card}>
            <h3>Account Settings</h3>
            <button className={styles.button}>Edit Profile</button>
            <button className={styles.button}>Change Password</button>
            <button className={styles.button}>Privacy Settings</button>
          </div>
        </div>
      </div>
    </main>
  );
}
