import type { AppProps } from 'next/app';
import localFont from 'next/font/local';
import '../styles/globals.css';

// Geist by Vercel (SIL Open Font License), self-hosted as a variable font.
const geist = localFont({
  src: '../styles/fonts/Geist-Variable.woff2',
  variable: '--font-geist-sans',
  weight: '100 900',
  display: 'swap',
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${geist.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
