'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TransitionLink from '../../components/TransitionLink';

export default function Work() {
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set(".work-profile-icon", { scale: 0 });
            gsap.set(".work-header-arrow-icon", { scale: 0 });
            gsap.set(".line-inner", { y: "120%" });

            const headerTl = gsap.timeline({ delay: 0.75 });
            headerTl.to(".work-profile-icon", { scale: 1, duration: 1, ease: "power4.out" });
            headerTl.to(".line-inner", { y: "0%", duration: 1, ease: "power4.out", stagger: 0.1 }, "-=0.9");
            headerTl.to(".work-header-arrow-icon", { scale: 1, duration: 0.75, ease: "power4.out" }, "-=0.9");

            gsap.set(".work-item", { opacity: 0, scale: 0.75 });

            const rows = document.querySelectorAll(".work-items .row");
            rows.forEach((row) => {
                const workItems = row.querySelectorAll(".work-item");
                workItems.forEach((item, index) => {
                    const fromLeft = index % 2 === 0;
                    gsap.set(item, {
                        x: fromLeft ? -1000 : 1000,
                        rotation: fromLeft ? -50 : 50,
                        transformOrigin: "center center"
                    });
                });

                ScrollTrigger.create({
                    trigger: row,
                    start: "top 75%",
                    onEnter: () => {
                        gsap.to(workItems, {
                            duration: 1, x: 0, rotation: 0, opacity: 1, scale: 1, ease: "power4.out"
                        });
                    }
                });
            });
        });
        return () => ctx.revert();
    }, []);

    const projects = [
        { img: '1', title: 'Tech Giant Scale', subtitle: 'SEO & Organic Growth' },
        { img: '2', title: 'Luxury Fashion', subtitle: 'PPC & Paid Social' },
        { img: '3', title: 'SaaS Platform', subtitle: 'Go-To-Market Strategy' },
        { img: '4', title: 'City-Wide Search', subtitle: 'Local SEO Dominance' },
        { img: '5', title: 'Creator Push', subtitle: 'Influencer Marketing' },
        { img: '6', title: 'Media Engine', subtitle: 'Content Marketing' },
        { img: '7', title: 'Retention Loop', subtitle: 'Email Automation' },
        { img: '8', title: 'Data Dashboard', subtitle: 'Web Analytics & CRO' },
        { img: '9', title: 'Brand Identity', subtitle: 'Visual Strategy' },
        { img: '10', title: 'Viral Campaign', subtitle: 'Video Production' },
    ];

    // Group into pairs
    const rows = [];
    for (let i = 0; i < projects.length; i += 2) {
        rows.push(projects.slice(i, i + 2));
    }

    return (
        <div className="work-page">
            <section className="work-header">
                <div className="work-header-content">
                    <div className="work-profile-icon">
                        <img src="/images/work-header/work-portrait.webp" alt="Aura Work" />
                    </div>

                    <div style={{ overflow: 'hidden' }}><p className="line-inner">Proven Results. Real Impact.</p></div>

                    <div className="work-header-title">
                        <div style={{ overflow: 'hidden' }}><h1 className="line-inner">Campaigns That</h1></div>
                        <div style={{ overflow: 'hidden' }}><h1 className="line-inner">Move The Needle</h1></div>
                    </div>

                    <div className="work-header-arrow-icon">
                        <h1>&#8595;</h1>
                    </div>
                </div>
                <div className="work-footer">
                    <div className="work-footer-left"><p className="mn">Case Studies 2025</p></div>
                    <div className="work-footer-scroll-down"><p className="mn">///////////////////</p></div>
                    <div className="work-footer-tags"><p className="mn">View Our Results</p></div>
                </div>
            </section>

            <section className="work-items">
                {rows.map((pair, rowIndex) => (
                    <div className="row" key={rowIndex}>
                        {pair.map((project, colIndex) => (
                            <div className="work-item" key={colIndex}>
                                <div className="work-item-img">
                                    <TransitionLink href="/project">
                                        <img src={`/images/work-items/work-item-${project.img}.webp`} alt={project.title} />
                                    </TransitionLink>
                                </div>
                                <div className="work-item-content">
                                    <h3>{project.title}</h3>
                                    <p className="mn">{project.subtitle}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </section>
        </div>
    );
}
