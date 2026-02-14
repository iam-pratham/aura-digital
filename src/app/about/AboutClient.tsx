'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ContactCta from '@/components/ContactCta';

export default function About() {
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set([".stats-item-1", ".stats-item-2", ".stats-item-3"], {
                scale: 0,
            });

            ScrollTrigger.create({
                trigger: ".stats",
                start: "top 50%",
                onEnter: () => {
                    gsap.to([".stats-item-1", ".stats-item-2", ".stats-item-3"], {
                        scale: 1,
                        duration: 1,
                        stagger: 0.1,
                        ease: "power4.out",
                    });
                },
                toggleActions: "play none none none"
            });

            if (window.innerWidth > 1000) {
                gsap.to(".about-hero-portrait", {
                    y: -200,
                    rotation: -25,
                    scrollTrigger: {
                        trigger: ".about-hero",
                        start: "top top",
                        end: "bottom top",
                        scrub: 1,
                    },
                });

                // Tags
                const tags = [
                    { id: "#tag-1", y: -300, r: -45 },
                    { id: "#tag-2", y: -150, r: 70 },
                    { id: "#tag-3", y: -400, r: 120 },
                    { id: "#tag-4", y: -350, r: -60 },
                    { id: "#tag-5", y: -200, r: 100 },
                ];

                tags.forEach(tag => {
                    gsap.to(tag.id, {
                        y: tag.y,
                        rotation: tag.r,
                        scrollTrigger: {
                            trigger: ".about-copy",
                            start: "top bottom",
                            end: "bottom+=100% top",
                            scrub: 1,
                        },
                    });
                });
            }
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="about-hero-header">
                    <h1>We Are</h1>
                    <h1>Aura Digital</h1>
                </div>
                <div className="about-hero-bio">
                    <p className="ss">
                        We’re a full-service digital marketing agency that thrives on data chaos, joyful insights,
                        and strategies that make your revenue chart tilt upwards. Our work blends
                        analytical thinking with creative execution — whether it’s SEO, PPC,
                        or a viral social concept that shouldn’t work (but totally does). If it clicks, converts, or scales — we’re
                        into it.
                    </p>
                    <p className="mn">Inside our heads / highly calculated</p>
                </div>
                <div className="about-hero-portrait">
                    <img src="/images/services-header/portrait.webp" alt="Aura Team" />
                </div>
            </section>

            <section className="about-copy">
                <div className="about-copy-content">
                    <h3>
                        We build campaigns that convert — literally and financially. From
                        <span>bold</span>
                        brand stories to <span>precision-targeted</span> ads, our work lives in the
                        digital space where data, creativity, and <span>smart</span> optimizations
                        come out to play. We&apos;re not here to guess; we&apos;re here to
                        <span>grow</span>.
                    </h3>
                    <h3>
                        Every account we manage is a <span>battlefield</span> — where keywords get
                        competitive, ads have <span>urgency</span>, and funnels get
                        <span>optimized</span>. We like clean data with a
                        <span>wild</span> ROI, smart systems that don’t take themselves too
                        <span>slowly</span>, and growth that moves like it means it.
                    </h3>
                    <h3>
                        Aura Digital isn’t just a name — it’s a growth habit. We’ve spent the
                        last few years building visibility,
                        <span>profitable</span> funnels, and <span>scalable</span> revenue streams
                        for clients who love good results and aren’t afraid to scale
                        it. If that sounds like you, let’s make <span>money</span> together.
                    </h3>
                </div>
                <div className="tag" id="tag-1"><p>Strategic</p></div>
                <div className="tag" id="tag-2"><p>Data-Driven</p></div>
                <div className="tag" id="tag-3"><p>Scalable</p></div>
                <div className="tag" id="tag-4"><p>Transparent</p></div>
                <div className="tag" id="tag-5"><p>Profitable</p></div>
            </section>

            <section className="skills">
                <div className="skills-copy">
                    <p className="mn">01........................SearchEngineOpt</p>
                    <p className="mn">02......................PayPerClickAds</p>
                    <p className="mn">03..........................SocialMarketing</p>
                    <p className="mn">04......................ContentStrategy</p>
                    <p className="mn">05............................EmailAutomation</p>
                    <p className="mn">06.........................WebAnalytics</p>
                    <p className="mn">07......................ConversionRateOpt</p>
                </div>
            </section>

            <section className="stats">
                <div className="stats-row">
                    <div className="stats-col stats-header">
                        <h1>We love numbers, and they love us back</h1>
                        <p>Some impact stats from the Aura-verse</p>
                    </div>
                    <div className="stats-col stats-item-1">
                        <h1>300%</h1>
                        <p>Average ROI increase for our longer-term partners (year over year)</p>
                    </div>
                </div>
                <div className="stats-row">
                    <div className="stats-col stats-item-2">
                        <h1>$10M+</h1>
                        <p>Ad spend managed profitably across Google, Meta, and TikTok</p>
                    </div>
                    <div className="stats-col stats-item-3">
                        <h1>50+</h1>
                        <p> brands who said “wow” — and saw the revenue chart spike</p>
                    </div>
                </div>
            </section>

            <ContactCta />
        </div>
    );
}
