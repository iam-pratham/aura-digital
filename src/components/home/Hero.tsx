'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Hero() {
    const imgRef = useRef<HTMLImageElement>(null);
    const holderRef = useRef<HTMLDivElement>(null);
    const imgContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let currentImageIndex = 1;
        const totalImages = 10;

        const interval = setInterval(() => {
            currentImageIndex = currentImageIndex >= totalImages ? 1 : currentImageIndex + 1;
            if (imgRef.current) {
                imgRef.current.src = `/images/hero/img${currentImageIndex}.webp`;
            }
        }, 250);

        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: holderRef.current,
                start: "top bottom",
                end: "top top",
                onUpdate: (self) => {
                    const progress = self.progress;
                    gsap.set(imgContainerRef.current, {
                        y: `${-110 + 110 * progress}%`,
                        scale: 0.25 + 0.75 * progress,
                        rotation: -15 + 15 * progress,
                    });
                }
            });
        });

        return () => {
            clearInterval(interval);
            ctx.revert();
        };
    }, []);

    return (
        <>
            <section className="hero">
                <div className="hero-header-wrapper">
                    <div className="hero-header hero-header-1">
                        <h1>Aura</h1>
                    </div>
                    <div className="hero-header hero-header-2">
                        <h1>Digital</h1>
                    </div>
                </div>
                <div className="hero-footer">
                    <div className="hero-footer-left">
                        <p className="mn">Growth by Aura 2025</p>
                    </div>
                    <div className="hero-footer-scroll-down">
                        <p className="mn">///////////////////</p>
                    </div>
                    <div className="hero-footer-tags">
                        <p className="mn">Scale Mode: ON</p>
                    </div>
                </div>
            </section>

            <section className="hero-img-holder" ref={holderRef}>
                <div className="hero-img" ref={imgContainerRef}>
                    <img ref={imgRef} src="/images/hero/img1.webp" alt="" />
                </div>
            </section>
        </>
    );
}
