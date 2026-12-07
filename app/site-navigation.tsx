'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { assetPath } from './asset-path';

const navigation = [
  ['#about', 'Sobre mí'],
  ['#work', 'Proyectos'],
  ['#experience', 'Trayectoria'],
  ['#recognition', 'Premios y charlas'],
  ['#capabilities', 'Conocimientos'],
  ['#education', 'Formación'],
  ['#contact', 'Contacto'],
];

export function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="top-nav" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <a className="brand" href="#profile" aria-label="RGS DEV, inicio" onClick={() => setMenuOpen(false)}>
        <Image src={assetPath('/rgs-dev-logo.svg')} alt="" width={184} height={44} loading="eager" />
      </a>
      <button ref={menuButton} className="nav-cta nav-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-links" onClick={() => setMenuOpen((open) => !open)}>
        {menuOpen ? 'Cerrar menú' : 'Menú'}
      </button>
      <nav id="site-links" className={menuOpen ? 'site-links is-open' : 'site-links'} aria-label="Navegación principal">
        {navigation.map(([href, label]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
    </header>
  );
}
