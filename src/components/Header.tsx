'use client';

import { useState, useRef, useEffect } from 'react';
import TransitionLink from '../components/TransitionLink';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const isAnimating = useRef(false);
    const lastScrollY = useRef(0);
    const pathname = usePathname();

    const overlayRef = useRef<HTMLDivElement>(null);
    const openLabelRef = useRef<HTMLParagraphElement>(null);
    const closeLabelRef = useRef<HTMLParagraphElement>(null);

    // Close menu when route changes
    useEffect(() => {
        if (isOpen) {
            // Reset body styles immediately
            document.body.style.position = "";
            document.body.style.top = "";
            document.body.style.width = "";
            window.scrollTo(0, 0); // Next.js handles scroll restoration usually, but we want top on new page

            // Reset GSAP state
            if (overlayRef.current && openLabelRef.current && closeLabelRef.current) {
                gsap.set(openLabelRef.current, { y: "0rem" });
                gsap.set(closeLabelRef.current, { y: "0rem" });
                gsap.set(overlayRef.current, { opacity: 0 });
                overlayRef.current.style.pointerEvents = 'none';
                gsap.set(overlayRef.current.querySelectorAll('.nav-item, .nav-footer-item-header, .nav-footer-item-copy'), {
                    opacity: 0,
                    y: "100%"
                });
            }
            setIsOpen(false);
            isAnimating.current = false;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);

    const toggleMenu = () => {
        if (!overlayRef.current || !openLabelRef.current || !closeLabelRef.current) return;

        if (isAnimating.current) {
            gsap.killTweensOf([overlayRef.current, openLabelRef.current, closeLabelRef.current, ".nav-item"]);
            isAnimating.current = false;
        }

        isAnimating.current = true;

        if (!isOpen) {
            lastScrollY.current = window.scrollY;
            document.body.style.position = 'fixed';
            document.body.style.top = `-${lastScrollY.current}px`;
            document.body.style.width = '100%';

            gsap.to(openLabelRef.current, { y: "-1rem", duration: 0.3 });
            gsap.to(closeLabelRef.current, { y: "-1rem", duration: 0.3 });

            gsap.to(overlayRef.current, {
                opacity: 1,
                duration: 0.3,
                onStart: () => {
                    if (overlayRef.current) overlayRef.current.style.pointerEvents = 'all';
                },
                onComplete: () => { isAnimating.current = false; }
            });

            gsap.to(overlayRef.current.querySelectorAll('.nav-item, .nav-footer-item-header, .nav-footer-item-copy'), {
                opacity: 1,
                y: "0%",
                duration: 0.75,
                stagger: 0.075,
                ease: "power4.out"
            });

            setIsOpen(true);
        } else {
            document.body.style.position = "";
            document.body.style.top = "";
            document.body.style.width = "";
            window.scrollTo(0, lastScrollY.current);

            gsap.to(openLabelRef.current, { y: "0rem", duration: 0.3 });
            gsap.to(closeLabelRef.current, { y: "0rem", duration: 0.3 });

            gsap.to(overlayRef.current, {
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                    if (overlayRef.current) {
                        overlayRef.current.style.pointerEvents = 'none';
                        gsap.set(overlayRef.current.querySelectorAll('.nav-item, .nav-footer-item-header, .nav-footer-item-copy'), {
                            opacity: 0,
                            y: "100%"
                        });
                    }
                    isAnimating.current = false;
                }
            });

            setIsOpen(false);
        }
    };

    const isActive = (path: string) => pathname === path ? 'active' : '';

    return (
        <>
            <nav>
                <div className="logo">
                    <div className="logo-container">
                        <p className="mn">
                            <TransitionLink href="/">
                                <span className="desktop-text">Aura</span><span className="mobile-text">A</span> ✦ <span className="desktop-text">Digital</span><span className="mobile-text">D</span>
                            </TransitionLink>
                        </p>
                    </div>
                </div>
                <div className={`menu-toggle-btn ${isOpen ? 'menu-open' : ''}`} onClick={toggleMenu}>
                    <div className="menu-toggle-btn-wrapper">
                        <p className="mn open-label" ref={openLabelRef}>Menu</p>
                        <p className="mn close-label" ref={closeLabelRef}>Close</p>
                    </div>
                </div>
            </nav>

            <div className="nav-overlay" ref={overlayRef} style={{ opacity: 0, pointerEvents: 'none' }}>
                <div className="nav-items">
                    <div className={`nav-item ${isActive('/')}`}>
                        <p><TransitionLink href="/">Home</TransitionLink></p>
                    </div>
                    <div className={`nav-item ${isActive('/work')}`}>
                        <p><TransitionLink href="/work">Services</TransitionLink></p>
                    </div>
                    <div className={`nav-item ${isActive('/about')}`}>
                        <p><TransitionLink href="/about">Agency</TransitionLink></p>
                    </div>
                    <div className={`nav-item ${isActive('/contact')}`}>
                        <p><TransitionLink href="/contact">Contact</TransitionLink></p>
                    </div>
                </div>

                <div className="nav-footer">
                    <div className="nav-footer-item">
                        <div className="nav-footer-item-header">
                            <p className="mn">Socials</p>
                        </div>
                        <div className="nav-footer-item-copy">
                            <p className="mn"><TransitionLink href="#" onClick={() => { }} >Instagram</TransitionLink></p>
                            <p className="mn"><TransitionLink href="#" onClick={() => { }} >LinkedIn</TransitionLink></p>
                        </div>
                    </div>
                    <div className="nav-footer-item">
                        <div className="nav-footer-item-copy">
                            <p className="mn">Aura — 2025 // Global</p>
                        </div>
                    </div>
                    <div className="nav-footer-item">
                        <div className="nav-footer-item-header">
                            <p className="mn">Inquiries</p>
                        </div>
                        <div className="nav-footer-item-copy">
                            <p className="mn">
                                <a href="mailto:growth@auradigital.com" target="_blank">growth@auradigital.com</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
