import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'RGS_DEV — Systems + Applied AI',
  description: 'Perfil profesional de Roger Ito: software, sistemas de IA aplicada y contexto.',
  openGraph: {
    title: 'RGS_DEV — Systems + Applied AI',
    description: 'Software, sistemas de IA aplicada y contexto.',
    images: [{ url: 'og.png', width: 1672, height: 940, alt: 'RGS_DEV — Systems + Applied AI' }],
  },
  icons: [{ rel: 'icon', url: 'favicon.svg' }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
