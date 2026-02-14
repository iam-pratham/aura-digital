'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

export default function Transition() {
    const pathname = usePathname();
    const isFirstLoad = useRef(true);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Initial Load Reveal
            if (isFirstLoad.current) {
                gsap.set(".transition-overlay", { scaleY: 1, transformOrigin: "top" });
                gsap.to(".transition-overlay", {
                    scaleY: 0,
                    duration: 0.8,
                    stagger: -0.1,
                    ease: "power2.inOut",
                    delay: 0.2,
                    onComplete: () => {
                        isFirstLoad.current = false;
                    }
                });
            } else {
                // Page Navigation Enter (Reveal)
                // The TransitionLink has already animated the curtain CLOSED (scaleY: 1).
                // Now we just need to OPEN it (scaleY: 0).

                // Ensure starting state is covered (in case of race conditions, though TransitionLink handles this)
                gsap.set(".transition-overlay", { scaleY: 1, transformOrigin: "top" });

                // Animate Out (Reveal new page)
                gsap.to(".transition-overlay", {
                    scaleY: 0,
                    duration: 0.8,
                    stagger: -0.1,
                    ease: "power2.inOut",
                    delay: 0.1 // Slight delay to ensure DOM is ready
                });
            }
        }, containerRef);

        return () => ctx.revert();
    }, [pathname]);

    return (
        <div className="transition" ref={containerRef}>
            <div className="transition-overlay overlay-1"></div>
            <div className="transition-overlay overlay-2"></div>
            <div className="transition-overlay overlay-3"></div>
            <div className="transition-overlay overlay-4"></div>
            <div className="transition-overlay overlay-5"></div>
        </div>
    );
}
