import Head from 'next/head';
import Footer from '../components/Footer';
import styles from '../styles/DefaultLayout.module.css';

export default function PrivacyPolicy() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Privacy Policy | GreenGarden</title>
        <meta name="description" content="GreenGarden Privacy Policy" />
      </Head>
      <h1>Privacy Policy</h1>
      <p>Placeholder per la Privacy Policy.</p>
      <Footer />
    </div>
  );
}