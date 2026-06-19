import { Plus_Jakarta_Sans } from 'next/font/google';

// Plus Jakarta Sans, weights 400–800. Exposed as the CSS var --font-jakarta
// which globals.css maps onto the design-system --font-sans token.
export const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});
