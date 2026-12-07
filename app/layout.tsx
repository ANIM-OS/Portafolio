import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = 'Roger Ito Gutierrez — Software e IA aplicada';
const description = 'Desarrollador de software e IA aplicada y estudiante de ingeniería en la Universidad ESAN. Proyectos, experiencia y formación en Lima, Perú.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? 'http://localhost:3000'),
  title,
  description,
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_PE',
    url: siteUrl,
    images: [{ url: 'og.png', width: 1672, height: 940, alt: 'Logotipo de RGS_DEV' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
