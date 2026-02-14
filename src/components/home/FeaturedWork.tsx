'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import TransitionLink from '../TransitionLink';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function FeaturedWork() {
    const containerRef = useRef<HTMLElement>(null);
    const titlesRef = useRef<HTMLDivElement>(null);
    const imagesContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const featuredCardPosSmall = [
            { y: 100, x: 1000 }, { y: 1500, x: 100 }, { y: 1250, x: 1950 }, { y: 1500, x: 850 }, { y: 200, x: 2100 },
            { y: 250, x: 600 }, { y: 1100, x: 1650 }, { y: 1000, x: 800 }, { y: 900, x: 2200 }, { y: 150, x: 1600 },
        ];
        const featuredCardPosLarge = [
            { y: 800, x: 5000 }, { y: 2000, x: 3000 }, { y: 240, x: 4450 }, { y: 1200, x: 3450 }, { y: 500, x: 2200 },
            { y: 750, x: 1100 }, { y: 1850, x: 3350 }, { y: 2200, x: 1300 }, { y: 3000, x: 1950 }, { y: 500, x: 4500 },
        ];

        const ctx = gsap.context(() => {
            const initAnimations = () => {
                if (window.innerWidth <= 1000) {
                    // Mobile logic (often disabled in original script)
                    if (ScrollTrigger.getById('featuredWorkTrigger')) {
                        ScrollTrigger.getById('featuredWorkTrigger')?.kill();
                    }
                    return;
                }

                // Kill previous
                if (ScrollTrigger.getById('featuredWorkTrigger')) {
                    ScrollTrigger.getById('featuredWorkTrigger')?.kill();
                }

                const featuredCardPos = window.innerWidth >= 1600 ? featuredCardPosLarge : featuredCardPosSmall;
                const moveDistance = window.innerWidth * 4;
                const featuredImgCards = gsap.utils.toArray('.featured-img-card') as HTMLDivElement[];

                // Set initial positions
                featuredImgCards.forEach((card, i) => {
                    if (featuredCardPos[i]) {
                        gsap.set(card, { x: featuredCardPos[i].x, y: featuredCardPos[i].y, z: -1500, scale: 0 });
                    }
                });

                ScrollTrigger.create({
                    id: 'featuredWorkTrigger',
                    trigger: containerRef.current,
                    start: "top top",
                    end: `+=${window.innerHeight * 5}px`,
                    pin: true,
                    scrub: 1,
                    onUpdate: (self) => {
                        const xPosition = -moveDistance * self.progress;
                        gsap.set(titlesRef.current, { x: xPosition });

                        featuredImgCards.forEach((featuredImgCard, index) => {
                            const staggerOffset = index * 0.075;
                            const scaledProgress = (self.progress - staggerOffset) * 2;
                            const individualProgress = Math.max(0, Math.min(1, scaledProgress));
                            const newZ = -1500 + (1500 + 1500) * individualProgress;
                            const scaleProgress = Math.min(1, individualProgress * 10);
                            const scale = Math.max(0, Math.min(1, scaleProgress));

                            gsap.set(featuredImgCard, {
                                z: newZ,
                                scale: scale,
                            });
                        });

                        const indicators = document.querySelectorAll(".indicator");
                        const totalIndicators = indicators.length;
                        const progressPerIndicator = 1 / totalIndicators;

                        indicators.forEach((indicator, index) => {
                            const indicatorStart = index * progressPerIndicator;
                            const indicatorOpacity = self.progress > indicatorStart ? 1 : 0.2;
                            gsap.to(indicator, { opacity: indicatorOpacity, duration: 0.3 });
                        });
                    }
                });
            };

            initAnimations();
            window.addEventListener('resize', initAnimations);
            return () => window.removeEventListener('resize', initAnimations);
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="featured-work" ref={containerRef}>
            <div className="featured-images" ref={imagesContainerRef}>
                {[...Array(10)].map((_, i) => (
                    <div key={i} className={`featured-img-card featured-img-card-${i + 1}`}>
                        <img src={`/images/work-items/work-item-${i + 1}.webp`} alt="" />
                    </div>
                ))}
            </div>
            <div className="featured-titles" ref={titlesRef}>
                <div className="featured-title-wrapper">
                    <h1 className="featured-title">Recent Wins</h1>
                </div>
                <div className="featured-title-wrapper">
                    <div className="featured-title-img">
                        <img src="/images/work-items/work-item-1.webp" alt="" />
                    </div>
                    <h1 className="featured-title">SaaS Scale-Up</h1>
                </div>
                <div className="featured-title-wrapper">
                    <div className="featured-title-img">
                        <img src="/images/work-items/work-item-2.webp" alt="" />
                    </div>
                    <h1 className="featured-title">E-com PPC</h1>
                </div>
                <div className="featured-title-wrapper">
                    <div className="featured-title-img">
                        <img src="/images/work-items/work-item-3.webp" alt="" />
                    </div>
                    <h1 className="featured-title">FinTech Brand</h1>
                </div>
                <div className="featured-title-wrapper">
                    <div className="featured-title-img">
                        <img src="/images/work-items/work-item-4.webp" alt="" />
                    </div>
                    <h1 className="featured-title">Health App Launch</h1>
                </div>
            </div>
            <div className="featured-work-indicator">
                {[1, 2, 3, 4, 5].map(section => (
                    <div key={section} style={{ display: 'contents' }}>
                        <p className="mn">{`0${section}`}</p>
                        {[...Array(10)].map((_, i) => <div key={`ind-${section}-${i}`} className="indicator"></div>)}
                    </div>
                ))}
            </div>
            <div className="featured-work-footer">
                <p className="mn">Success Stories [ 100+ ]</p>
                <p className="mn">///////////////////</p>
                <p className="mn"><TransitionLink href="/work">View Case Studies</TransitionLink></p>
            </div>
        </section>
    );
}
