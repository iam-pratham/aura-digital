'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ContactCta from '@/components/ContactCta';

export default function Project() {
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero animations
            gsap.set([".line-inner"], {
                y: "120%",
                position: "relative",
                willChange: "transform"
            });
            gsap.set(".project-hero-header-h1 img", { scale: 0 });

            const heroTl = gsap.timeline({ delay: 0.85 });
            heroTl.to(".line-inner", { y: "0%", duration: 1, ease: "power4.out", stagger: 0.05 });
            heroTl.to(".project-hero-header-h1 img", { scale: 1, duration: 1, ease: "power4.out" }, "-=1");

            // Scroll trigger
            ScrollTrigger.create({
                trigger: ".project-page-whitespace",
                start: "top bottom",
                end: "bottom bottom",
                scrub: 1,
                onUpdate: (self) => {
                    const wrapper = document.querySelector(".project-preview-wrapper") as HTMLElement;
                    const cols = document.querySelectorAll(".preview-col:not(.main-preview-col)") as NodeListOf<HTMLElement>;
                    const mainImg = document.querySelector(".preview-img.main-preview-img img") as HTMLElement;

                    if (!wrapper || !mainImg) return;

                    const maxScale = window.innerWidth < 900 ? 4 : 2.65;
                    const scale = 1 + self.progress * maxScale;
                    const yTrans = self.progress * 300;
                    const imgScale = 2 - self.progress * 0.85;

                    wrapper.style.transform = `translate(-50%, -50%) scale(${scale})`;
                    cols.forEach(col => col.style.transform = `translateY(${yTrans}px)`);
                    mainImg.style.transform = `scale(${imgScale})`;
                }
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="project-page">
            <section className="project-preview">
                <div className="project-preview-wrapper">
                    <div className="preview-col">
                        <div className="preview-img"><img src="/images/work-items/work-item-8.webp" alt="" /></div>
                        <div className="preview-img"><img src="/images/work-items/work-item-2.webp" alt="" /></div>
                        <div className="preview-img"><img src="/images/work-items/work-item-3.webp" alt="" /></div>
                    </div>
                    <div className="preview-col">
                        <div className="preview-img"><img src="/images/work-items/work-item-4.webp" alt="" /></div>
                        <div className="preview-img"><img src="/images/work-items/work-item-5.webp" alt="" /></div>
                        <div className="preview-img"><img src="/images/work-items/work-item-6.webp" alt="" /></div>
                    </div>
                    <div className="preview-col main-preview-col">
                        <div className="preview-img"><img src="/images/work-items/work-item-7.webp" alt="" /></div>
                        <div className="preview-img main-preview-img"><img src="/images/work-items/work-item-1.webp" alt="" /></div>
                        <div className="preview-img"><img src="/images/work-items/work-item-9.webp" alt="" /></div>
                    </div>
                    <div className="preview-col">
                        <div className="preview-img"><img src="/images/work-items/work-item-10.webp" alt="" /></div>
                        <div className="preview-img"><img src="/images/work-items/work-item-8.webp" alt="" /></div>
                        <div className="preview-img"><img src="/images/work-items/work-item-2.webp" alt="" /></div>
                    </div>
                    <div className="preview-col">
                        <div className="preview-img"><img src="/images/work-items/work-item-3.webp" alt="" /></div>
                        <div className="preview-img"><img src="/images/work-items/work-item-4.webp" alt="" /></div>
                        <div className="preview-img"><img src="/images/work-items/work-item-5.webp" alt="" /></div>
                    </div>
                </div>
            </section>

            <section className="project-hero">
                <div className="project-hero-header">
                    <div className="project-hero-header-h1">
                        <img src="/images/global/s6-dark.webp" alt="" />
                        <div style={{ overflow: 'hidden' }}><h1 className="line-inner">10X ROAS</h1></div>
                        <img src="/images/global/s6-dark.webp" alt="" />
                    </div>
                    <div className="project-tags">
                        <div style={{ overflow: 'hidden' }}><p className="mn line-inner">Paid Media</p></div>
                        <div style={{ overflow: 'hidden' }}><p className="mn line-inner">//</p></div>
                        <div style={{ overflow: 'hidden' }}><p className="mn line-inner">Conversion Rate Optimization</p></div>
                    </div>
                </div>
                <div className="project-hero-description">
                    <div style={{ overflow: 'hidden' }}>
                        <p className="line-inner">
                            This campaign redefined the client&apos;s digital presence. By leveraging
                            high-intent keywords and a retargeting matrix, we scaled revenue by
                            300% in just 90 days. It wasn&apos;t just about ads; it was a full-funnel
                            takeover that turned cold traffic into loyal brand
                            evangelists. Welcome to the new standard of growth.
                        </p>
                    </div>
                </div>
                <div className="project-hero-footer">
                    <div className="project-hero-footer-symbols">
                        <img src="/images/global/footer-icon.webp" alt="" />
                    </div>
                    <div className="project-hero-footer-scroll-down">
                        <p className="mn">Scroll Down</p>
                    </div>
                    <div className="project-hero-footer-tags">
                        <p className="mn">Project 0001</p>
                    </div>
                </div>
            </section>

            <section className="project-page-whitespace"></section>

            <section className="project-client-feedback">
                <div className="project-client-feedback-header"><h1>What They Said After</h1></div>
                <div className="project-client-feedback-copy">
                    <p>
                        &ldquo;Aura didn&apos;t just run ads — they built a money-printing ecosystem for us.
                        Every dollar spent felt intentional, every creative had a purpose.
                        We came in with zero traction and left with a brand that dominates the
                        market. Also, their reporting is weirdly addictive to read.&rdquo;
                    </p>
                </div>
                <div className="project-client-info">
                    <div className="project-client-icon"><img src="/images/project/client-portrait.webp" alt="Client portrait" /></div>
                    <div className="project-client-bio">
                        <p>Alex Rivera</p>
                        <p className="mn">CMO, TechBrand Inc.</p>
                    </div>
                </div>
            </section>

            <section className="project-snapshots">
                <div className="project-snapshot"><img src="/images/work-items/work-item-6.webp" alt="" /></div>
                <div className="project-snapshot"><img src="/images/work-items/work-item-8.webp" alt="" /></div>
                <div className="project-snapshot"><img src="/images/work-items/work-item-10.webp" alt="" /></div>
            </section>

            <ContactCta />
        </div>
    );
}
