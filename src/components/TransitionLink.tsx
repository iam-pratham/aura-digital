'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MouseEvent } from 'react';
import gsap from 'gsap';

export default function TransitionLink({ href, children, className, onClick }: { href: string, children: React.ReactNode, className?: string, onClick?: () => void }) {
    const router = useRouter();

    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
        // Allow default behavior for modifier keys
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        e.preventDefault();

        // Don't transition if we are already on the page
        const currentPath = window.location.pathname;
        if (currentPath === href) {
            if (onClick) onClick();
            return;
        }

        if (onClick) onClick();

        // Animate IN (Cover screen)
        gsap.set(".transition-overlay", { scaleY: 0, transformOrigin: "bottom" });
        gsap.to(".transition-overlay", {
            scaleY: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.inOut",
            onComplete: () => {
                router.push(href);
            }
        });
    };

    return (
        <Link href={href} className={className} onClick={handleClick}>
            {children}
        </Link>
    );
}
