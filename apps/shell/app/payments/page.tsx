'use client';

import { useEffect, useState } from 'react';
import styles from './microfrontend.module.css';

export default function PaymentsPage() {
  const [mfeUrl, setMfeUrl] = useState<string>('');

  useEffect(() => {
    // Get the deployed microfrontend URL from environment variable
    // In production, this would be set in Vercel environment variables
    const url = process.env.NEXT_PUBLIC_PAYMENTS_URL || 'http://localhost:3001';
    setMfeUrl(url);
  }, []);

  if (!mfeUrl) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading Payments UI...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <iframe
        src={mfeUrl}
        className={styles.iframe}
        title="Payments UI"
        allow="fullscreen"
      />
    </div>
  );
}
