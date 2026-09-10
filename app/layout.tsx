import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Roger Ito — Software e IA aplicada',
  description: 'Roger Ito, emprendedor y estudiante de ingeniería en la Universidad ESAN. Proyectos de software e IA aplicada para empresas y educación.',
  openGraph: {
    title: 'Roger Ito — Software e IA aplicada',
    description: 'Proyectos de Roger Ito: software e IA aplicada para gestión empresarial, educación e interacción conversacional.',
    images: [{ url: 'og.png', width: 1672, height: 940, alt: 'Roger Ito — Software e IA aplicada' }],
  },
  icons: [{ rel: 'icon', url: 'favicon.svg' }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
