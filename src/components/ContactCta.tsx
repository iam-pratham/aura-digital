import TransitionLink from './TransitionLink';

export default function ContactCta() {
    return (
        <section className="contact-cta">
            <div className="contact-button">
                <TransitionLink href="/contact"></TransitionLink>
                <div className="contact-text-small">
                    <p>Ready to Dominate Your Niche?</p>
                </div>
                <div className="contact-text-large">
                    <h1>Get Audit</h1>
                </div>
            </div>
        </section>
    );
}
