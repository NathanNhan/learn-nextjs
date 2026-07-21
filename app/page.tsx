import Link from 'next/link';
import styles from './styles/Home.module.css';
import { Metadata } from 'next';


export const metadata: Metadata = {
  title: 'Trọng Nhân Dev - Home',
  keywords: 'Home',
 
};

export default function Home() {
  return (
    <>

      <div>
        <h1 className={styles.title}>Hello, Next.js!</h1>
        <p className={styles.text}>Welcome to your Next.js application.</p>
        <Link className={styles.btn} href="/about">
          Learn More
        </Link>
      </div>
    </>
  );
}
