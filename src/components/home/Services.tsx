'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Services() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const initAnimations = () => {
                if (window.innerWidth <= 1000) return;

                const services = gsap.utils.toArray(".service-card") as HTMLElement[];

                ScrollTrigger.create({
                    trigger: services[0],
                    start: "top 50%",
                    endTrigger: services[services.length - 1],
                    end: "top 150%",
                });

                services.forEach((service, index) => {
                    const isLastServiceCard = index === services.length - 1;
                    const serviceCardInner = service.querySelector(".service-card-inner");

                    if (!isLastServiceCard) {
                        ScrollTrigger.create({
                            trigger: service,
                            start: "top 45%",
                            endTrigger: ".contact-cta",
                            end: "top 90%",
                            pin: true,
                            pinSpacing: false,
                        });

                        gsap.to(serviceCardInner, {
                            y: `-${(services.length - index) * 14}vh`,
                            ease: "none",
                            scrollTrigger: {
                                trigger: service,
                                start: "top 45%",
                                endTrigger: ".contact-cta",
                                end: "top 90%",
                                scrub: true,
                            },
                        });
                    }
                });
            };

            initAnimations();
        });

        return () => ctx.revert();
    }, []);

    return (
        <>
            <section className="services-header">
                <div className="services-header-content">
                    <div className="services-profile-icon">
                        <img src="/images/services-header/portrait.webp" alt="Aura Team" />
                    </div>
                    <p>Data-Driven. Human-Centric.</p>
                    <div className="services-header-title">
                        <h1>Marketing Mastery</h1>
                        <h1>That Converts</h1>
                    </div>
                    <div className="services-header-arrow-icon">
                        <h1>&#8595;</h1>
                    </div>
                </div>
            </section>

            <section className="services" ref={containerRef}>
                <div className="service-card" id="service-card-1">
                    <div className="service-card-inner">
                        <div className="service-card-content">
                            <h1>SEO Strategy</h1>
                        </div>
                        <div className="service-card-img">
                            <img src="/images/services/service-1.webp" alt="SEO Strategy" />
                        </div>
                    </div>
                </div>
                <div className="service-card" id="service-card-2">
                    <div className="service-card-inner">
                        <div className="service-card-content">
                            <h1>Paid Media</h1>
                        </div>
                        <div className="service-card-img">
                            <img src="/images/services/service-2.webp" alt="Paid Media" />
                        </div>
                    </div>
                </div>
                <div className="service-card" id="service-card-3">
                    <div className="service-card-inner">
                        <div className="service-card-content">
                            <h1>Social Growth</h1>
                        </div>
                        <div className="service-card-img">
                            <img src="/images/services/service-3.webp" alt="Social Growth" />
                        </div>
                    </div>
                </div>
                <div className="service-card" id="service-card-4">
                    <div className="service-card-inner">
                        <div className="service-card-content">
                            <h1>Content Engine</h1>
                        </div>
                        <div className="service-card-img">
                            <img src="/images/services/service-4.webp" alt="Content Engine" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
