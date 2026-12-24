"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import hamburger from '../../../public/header/hamburgermenuicon.svg';
import logo from '../../../public/header/sametmathsicon.svg';
import logo1 from '../../../public/header/sametmathsicon1.svg';
import home from '../../../public/header/homeicon.svg';
import game from '../../../public/header/gamesicon.png';
import book from '../../../public/header/bookicon.svg';
import about from '../../../public/header/abouticon.svg';
import phone from '../../../public/header/phoneicon.svg';
import customer from '../../../public/header/customericon.svg';
import styles from './header.module.scss';

const NAV_ITEMS = [
    { href: '/', label: 'Anasayfa', icon: home, alt: 'Anasayfa' },
    { href: 'https://lokasyonoyun.netlify.app/', label: 'Lokasyon Oyun', icon: game, alt: 'Oyun', external: true },
    { href: '/testler', label: 'Testler', icon: book, alt: 'Testler' },
    { href: '/ours', label: 'Biz Kimiz ?', icon: about, alt: 'Biz Kimiz' },
    { href: '/communication', label: 'İletişim', icon: phone, alt: 'İletişim' },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const headerRef = useRef(null);
    const pathname = usePathname();

    const toggleMenu = () => setMenuOpen((prev) => !prev);
    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        if (!menuOpen) return;

        const handleClickOutside = (event) => {
            if (headerRef.current && !headerRef.current.contains(event.target)) {
                closeMenu();
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') closeMenu();
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [menuOpen]);

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 860;
            setIsMobile(mobile);
            if (!mobile) setMenuOpen(false);
        };

        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleResize();
        handleScroll();
        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
        <header
            className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
            ref={headerRef}
        >
            <Link href="/" className={styles.logoLink} onClick={closeMenu}>
                <Image
                    className={styles.headerLogo}
                    src={isMobile ? logo1 : logo}
                    alt="Lokasyon Matematik Logo"
                    width={isMobile ? 165 : 290}
                    height={isMobile ? 52 : 85}
                    priority
                />
            </Link>

            <button
                type="button"
                className={`${styles.hamburger} ${menuOpen ? styles.active : ''}`}
                onClick={toggleMenu}
                aria-expanded={menuOpen}
                aria-label="Menüyü Aç/Kapat"
            >
                <Image src={hamburger} width={28} height={28} alt="Menü" />
            </button>

            <ul className={`${styles.link} ${menuOpen ? styles.open : ''}`}>
                {NAV_ITEMS.map((item) => {
                    const isActive = !item.external && pathname === item.href;
                    return (
                        <li key={item.href}>
                            {item.external ? (
                                <a
                                    className={styles.headerlink}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={closeMenu}
                                >
                                    <Image src={item.icon} width={20} height={20} alt={item.alt} />
                                    <span>{item.label}</span>
                                </a>
                            ) : (
                                <Link
                                    className={`${styles.headerlink} ${isActive ? styles.active : ''}`}
                                    href={item.href}
                                    onClick={closeMenu}
                                >
                                    <Image src={item.icon} width={20} height={20} alt={item.alt} />
                                    <span>{item.label}</span>
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ul>
        </header>

        {/* backdrop-filter içeren header'ın içinde position: fixed çalışmaz.
            Anasayfada FixedIcons zaten arama butonu gösterir. */}
        {isMobile && pathname !== '/' && (
            <div className={styles.phoneLink}>
                <a href="tel:+905073195505" aria-label="Bizi Arayın">
                    <Image src={customer} width={22} height={22} alt="" />
                </a>
            </div>
        )}
        </>
    );
}