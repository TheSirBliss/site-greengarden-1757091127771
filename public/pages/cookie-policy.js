import Head from 'next/head';
import Footer from '../components/Footer';
import styles from '../styles/DefaultLayout.module.css';

export default function CookiePolicy() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Cookie Policy | GreenGarden</title>
        <meta name="description" content="GreenGarden Cookie Policy" />
      </Head>
      <h1>Cookie Policy</h1>
      <p>Placeholder per la Cookie Policy.</p>
      <Footer />
    </div>
  );
}