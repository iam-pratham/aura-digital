import TransitionLink from './TransitionLink';

export default function Footer() {
    return (
        <footer>
            <div className="footer-container">
                <div className="footer-symbols footer-symbols-1">
                    <img src="/images/global/footer-icon.webp" alt="" />
                    <img src="/images/global/footer-icon.webp" alt="" />
                </div>
                <div className="footer-symbols footer-symbols-2">
                    <img src="/images/global/footer-icon.webp" alt="" />
                    <img src="/images/global/footer-icon.webp" alt="" />
                </div>
                <div className="footer-header">
                    <h1>Aura Digital</h1>
                </div>
                <div className="footer-row">
                    <div className="footer-col">
                        <p>Explore</p>
                        <p><TransitionLink href="/work">Services</TransitionLink></p>
                        <p><TransitionLink href="/about">Agency</TransitionLink></p>
                        <p><TransitionLink href="/contact">Contact</TransitionLink></p>
                    </div>
                    <div className="footer-col">
                        <p>Resources</p>
                        <p>Case Studies</p>
                        <p>Blog</p>
                        <p>ROI Calculator</p>
                    </div>
                    <div className="footer-col">
                        <p>Connect</p>
                        <p>
                            <a href="https://www.youtube.com/@indigen" target="_blank" rel="noopener noreferrer">YouTube</a>
                        </p>
                        <p>
                            <a href="https://indigen.gumroad.com/l/indigenpro" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        </p>
                        <p>
                            <a href="https://www.instagram.com/indigenweb/" target="_blank" rel="noopener noreferrer">Instagram</a>
                        </p>
                    </div>
                    <div className="footer-col">
                        <p>Legal</p>
                        <p>Privacy Policy</p>
                        <p>Terms of Service</p>
                    </div>
                </div>
                <div className="copyright-info">
                    <p className="mn">AURA - 2025</p>
                    <p className="mn">//</p>
                    <p className="mn">
                        Built by
                        <a href="#">Indigen</a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
