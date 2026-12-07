import type { AppProps } from 'next/app';
import { Public_Sans, Source_Serif_4 } from 'next/font/google';
import '../styles/globals.css';

const sans = Public_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const serif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif', display: 'swap' });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${sans.variable} ${serif.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
