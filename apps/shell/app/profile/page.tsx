'use client';

import { useEffect, useState } from 'react';
import styles from './microfrontend.module.css';

export default function ProfilePage() {
  const [mfeUrl, setMfeUrl] = useState<string>('');

  useEffect(() => {
    // Get the deployed microfrontend URL from environment variable
    // In production, this would be set in Vercel environment variables
    const url = process.env.NEXT_PUBLIC_PROFILE_URL || 'http://localhost:3002';
    setMfeUrl(url);
  }, []);

  if (!mfeUrl) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading Profile UI...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <iframe
        src={mfeUrl}
        className={styles.iframe}
        title="Profile UI"
        allow="fullscreen"
      />
    </div>
  );
}
