"use client";

import React from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Whatsapp from '../../../public/FixedIcons/whatsapplogo.svg';
import Phone from '../../../public/FixedIcons/phonelogo.svg';
import Instagram from '../../../public/FixedIcons/instagramlogo.svg';
import styles from './FixedIcons.module.scss';

const LINKS = [
  { href: 'tel:+905073195505', label: 'Ara', icon: Phone },
  { href: 'https://wa.me/905073195505', label: 'WhatsApp', icon: Whatsapp, external: true },
  {
    href: 'https://www.instagram.com/lokasyonmatematik?igsh=MW10bmFnN25xODVtdw%3D%3D&utm_source=qr',
    label: 'Instagram',
    icon: Instagram,
    external: true,
  },
];

// Bottom bar on every page for phone and tablet; floating icons only on the home page for wide screens
export default function FixedIcons() {
  const isHome = usePathname() === '/';

  return (
    <nav
      className={`${styles.fixedIcons} ${isHome ? '' : styles.mobileOnly}`}
      aria-label="Hızlı iletişim"
    >
      {LINKS.map(({ href, label, icon, external }) => (
        <a
          key={label}
          href={href}
          className={styles.item}
          aria-label={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <Image src={icon} alt="" className={styles.icon} width={40} height={40} />
          <span className={styles.label}>{label}</span>
        </a>
      ))}
    </nav>
  );
}
