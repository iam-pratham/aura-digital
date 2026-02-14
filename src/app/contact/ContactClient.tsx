'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Contact() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const container = containerRef.current;

        let isDesktop = window.innerWidth > 1000;
        let animationId: number | null = null;
        let mouseMoveListener: ((e: MouseEvent) => void) | null = null;

        // Config
        const config = {
            imageCount: 10,
            imageLifespan: 600,
            mouseThreshold: 60,
            inDuration: 0.4,
            outDuration: 0.3,
        };

        const images = Array.from({ length: config.imageCount }, (_, i) => `/images/work-items/work-item-${i + 1}.webp`);

        interface TrailItem {
            element: HTMLImageElement;
            rotation: number;
            removeTime: number;
            timeline?: gsap.core.Timeline;
        }

        const trail: TrailItem[] = [];

        let mouseX = 0, mouseY = 0, lastMouseX = 0, lastMouseY = 0;

        const isInContainer = (x: number, y: number) => {
            const rect = container.getBoundingClientRect();
            return (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom);
        };

        const hasMovedEnough = () => {
            const distance = Math.sqrt(Math.pow(mouseX - lastMouseX, 2) + Math.pow(mouseY - lastMouseY, 2));
            return distance > config.mouseThreshold;
        };

        const createImage = () => {
            const img = document.createElement("img");
            img.classList.add("trail-img");

            const randomIndex = Math.floor(Math.random() * images.length);
            const rotation = (Math.random() - 0.5) * 40; // Reduced rotation variance
            img.src = images[randomIndex];

            const rect = container.getBoundingClientRect();
            const relativeX = mouseX - rect.left;
            const relativeY = mouseY - rect.top;

            // Initial State using GSAP set for better performance than style manipulation
            gsap.set(img, {
                left: relativeX,
                top: relativeY,
                xPercent: -50,
                yPercent: -50,
                rotation: rotation,
                scale: 0,
                position: 'absolute',
                pointerEvents: 'none'
            });

            container.appendChild(img);

            // Animate In
            // We store the removeTime but primarily rely on GSAP timeline for lifecycle
            const tl = gsap.timeline({
                onComplete: () => {
                    if (img.parentNode) img.parentNode.removeChild(img);
                    // Remove from trail array
                    const index = trail.findIndex(t => t.element === img);
                    if (index > -1) trail.splice(index, 1);
                }
            });

            tl.to(img, {
                scale: 1,
                duration: config.inDuration,
                ease: "back.out(1.2)", // Bouncy ease for pop-in
            })
                .to(img, {
                    scale: 0,
                    duration: config.outDuration,
                    ease: "power2.in",
                    delay: config.imageLifespan / 1000
                });

            trail.push({
                element: img,
                rotation: rotation,
                removeTime: Date.now() + config.imageLifespan,
                timeline: tl
            });
        };

        const startAnimation = () => {
            mouseMoveListener = (e: MouseEvent) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                // Throttle creation logic here directly
                if (isInContainer(mouseX, mouseY)) {
                    if (trail.length === 0 || hasMovedEnough()) { // Always create if first, or moved enough
                        lastMouseX = mouseX;
                        lastMouseY = mouseY;
                        createImage();
                    }
                }
            };
            document.addEventListener("mousemove", mouseMoveListener);
        };

        const stopAnimation = () => {
            if (mouseMoveListener) {
                document.removeEventListener("mousemove", mouseMoveListener);
                mouseMoveListener = null;
            }
            // Kill all timelines and remove elements
            trail.forEach(item => {
                if (item.timeline) item.timeline.kill();
                if (item.element.parentNode) item.element.parentNode.removeChild(item.element);
            });
            trail.length = 0;
        };

        const handleResize = () => {
            const wasDesktop = isDesktop;
            isDesktop = window.innerWidth > 1000;
            if (isDesktop && !wasDesktop) startAnimation();
            else if (!isDesktop && wasDesktop) stopAnimation();
        };

        window.addEventListener("resize", handleResize);
        if (isDesktop) startAnimation();

        return () => {
            stopAnimation();
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div className="contact-page">
            <section className="contact trail-container" ref={containerRef}>
                <div className="contact-card contact-card-1">
                    <div className="contact-card-header-main">
                        <h1>Aura is listening</h1>
                        <p>
                            Got a bold revenue goal? Need a complete digital overhaul? or just want to audit your current strategy?
                            We’re all ears. Whether it’s a detailed RFP or just a “hey, let’s 10x this,” the inbox is open and
                            ready to convert.
                        </p>
                    </div>
                    <p className="mn contact-card-header">Partnerships & Audit</p>
                    <p className="mn">growth@auradigital.com</p>
                    <br />
                    <p className="mn contact-card-header">General Inquiries</p>
                    <p className="mn">hi@auradigital.com</p>
                </div>
                <div className="contact-card contact-card-2">
                    <p className="mn contact-card-header">Start Growth &#8599;</p>
                </div>
            </section>
        </div>
    );
}
