"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import hamburger from '../../../public/header/hamburgermenuicon.svg';
import logo from '../../../public/header/sametmathsicon.svg';
import logo1 from '../../../public/header/sametmathsicon1.svg';
import home from '../../../public/header/homeicon.svg';
import game from '../../../public/header/gamesicon.png';
import about from '../../../public/header/abouticon.svg';
import phone from '../../../public/header/phoneicon.svg';
import customer from '../../../public/header/customericon.svg';
import styles from './header.module.scss';

const NAV_ITEMS = [
    { href: '/', label: 'Anasayfa', icon: home, alt: 'Anasayfa' },
    { href: 'https://sametetkinlik.site/', label: 'Lokasyon Oyun', icon: game, alt: 'Oyun', external: true },
    { href: '/ours', label: 'Biz Kimiz ?', icon: about, alt: 'Biz Kimiz' },
    { href: '/communication', label: 'İletişim', icon: phone, alt: 'İletişim' },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const headerRef = useRef(null);

    const toggleMenu = () => setMenuOpen((prev) => !prev);
    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        if (!menuOpen) return;

        const handleClickOutside = (event) => {
            if (headerRef.current && !headerRef.current.contains(event.target)) {
                closeMenu();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [menuOpen]);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <header className={styles.header} ref={headerRef}>
            <Link href="/" onClick={closeMenu}>
                <Image
                    className={styles.headerLogo}
                    src={isMobile ? logo1 : logo}
                    alt="Lokasyon Matematik Logo"
                    width={isMobile ? 180 : 340}
                    height={isMobile ? 65 : 110}
                    priority
                />
            </Link>

            {isMobile && (
                <div className={styles.phoneLink}>
                    <a href="tel:+905073195505" aria-label="Bizi Arayın">
                        <Image src={customer} width={24} height={24} alt="Telefon" />
                    </a>
                </div>
            )}

            <button
                type="button"
                className={styles.hamburger}
                onClick={toggleMenu}
                aria-expanded={menuOpen}
                aria-label="Menüyü Aç/Kapat"
            >
                <Image src={hamburger} width={48} height={48} alt="Menü" />
            </button>

            <ul className={`${styles.link} ${menuOpen ? styles.open : ''}`}>
                {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                        {item.external ? (
                            <a
                                className={styles.headerlink}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeMenu}
                            >
                                <Image src={item.icon} width={24} height={24} alt={item.alt} />
                                {item.label}
                            </a>
                        ) : (
                            <Link
                                className={styles.headerlink}
                                href={item.href}
                                onClick={closeMenu}
                            >
                                <Image src={item.icon} width={24} height={24} alt={item.alt} />
                                {item.label}
                            </Link>
                        )}
                    </li>
                ))}
            </ul>
        </header>
    );
}