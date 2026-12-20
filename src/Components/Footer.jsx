import { FooterWrapper } from "../Styles/LayoutStyle";

const Icon = ({ name, ...props }) => {
    const paths = {
        arrow: <path d="M7 17 17 7M7 7h10v10" />,
        mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></>,
        phone: <path d="m8 3 3 5-3 3c1.5 2.5 2.5 3.5 5 5l3-3 5 3c0 3-2 5-5 5C9 20 4 15 3 8c0-3 2-5 5-5Z" />,
        pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
        linkedin: <><rect x="3" y="8" width="4" height="13" /><circle cx="5" cy="4" r="2" /><path d="M11 21V8h4v2a4 4 0 0 1 7 3v8h-4v-8a1.5 1.5 0 0 0-3 0v8Z" /></>,
        facebook: <path d="M14 21v-8h3l1-4h-4V7c0-1 .5-2 2-2h2V1h-3c-4 0-6 2-6 6v2H6v4h3v8Z" />,
        twitter: <path d="M22 5.9a8.2 8.2 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.6 1 4.2 4.2 0 0 0-7.2 3.8A11.8 11.8 0 0 1 3 4.8a4.2 4.2 0 0 0 1.3 5.6 4.1 4.1 0 0 1-1.9-.5 4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2 18.7a11.8 11.8 0 0 0 18.2-10 8.5 8.5 0 0 0 2-2.8Z" />,
    };
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
};

const services = ["Editorial SaaS Guest Posts", "Tier-1 Digital PR Outreach", "High-DR Niche Link Insertions", "Programmatic SEO Architecture", "Toxic Link Audit & Cleanup"];
const links = [["Backlinks & SEO", "backlinks-seo"], ["Case Studies", "case-studies"], ["About Us", "about"], ["Executive Team", "team"], ["Pricing Models", "pricing"], ["Audit Request", "seo-audit"]];

const Footer = () => (
    <FooterWrapper>
        <div className="footer-inner">
            <div className="footer-grid">
                <div className="footer-company">
                    <a className="footer-brand" href="/" aria-label="Digital Backlink home">
                        <span className="footer-logo"><img src={`${process.env.PUBLIC_URL}/images/logo.png`} alt="" /></span>
                        <strong className="brand-wordmark"><span className="brand-digital">DIGITAL</span><span className="brand-backlink">Backlink<span className="brand-accent" aria-hidden="true">.</span></span></strong>
                    </a>
                    <p className="footer-description">High-performance authoritative backlink acquisition, algorithmic data-led link velocity, and hyper-targeted organic SEO engines built for high-growth tech ventures.</p>
                    <address className="footer-contact">
                        <a href="tel:+919832900326"><Icon name="phone" /><span>+91 9832900326</span></a>
                        <a href="mailto:contact.digitalbacklink@gmail.com"><Icon name="mail" /><span>contact.digitalbacklink@gmail.com</span></a>
                        <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Rampur, Hura, Purulia, West Bengal, India - 723130")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Get directions to Rampur, Hura, Purulia, West Bengal, India - 723130 on Google Maps (opens in a new tab)"
                        ><Icon name="pin" /><span>Rampur, Hura, Purulia, West Bengal, India - 723130</span></a>
                    </address>
                </div>
                <nav className="footer-column" aria-label="Footer services">
                    <h2>Services Breakdown</h2>
                    <ul className="footer-services">{services.map(service => <li key={service}><a href="#services"><span className="link-chevron" aria-hidden="true">›</span>{service}</a></li>)}</ul>
                </nav>
                <nav className="footer-column" aria-label="Footer quick links">
                    <h2>Quick Links</h2>
                    <ul>{links.map(([label, target]) => <li key={target}><a href={`#${target}`}>{label}</a></li>)}</ul>
                </nav>
                <div className="footer-column footer-network">
                    <h2>Network & Intelligence</h2>
                    <p>Connect across professional link-graph networks and programmatic industry dispatches.</p>
                    <div className="footer-connect">
                        <a href="mailto:contact.digitalbacklink@gmail.com" aria-label="Email Digital Backlink"><Icon name="mail" /></a>
                        <a href="https://www.linkedin.com/company/digitalbacklink/" target="_blank" rel="noopener noreferrer" aria-label="Digital Backlink on LinkedIn (opens in a new tab)"><Icon name="linkedin" /></a>
                        {/* Replace these placeholders with links when profile URLs are available. */}
                        <span role="link" aria-disabled="true" aria-label="Digital Backlink on Facebook (coming soon)"><Icon name="facebook" /></span>
                        <span role="link" aria-disabled="true" aria-label="Digital Backlink on Twitter (coming soon)"><Icon name="twitter" /></span>
                    </div>
                    <a className="footer-cta" href="#seo-audit"><span><span className="status-dot" />Let's build your authority</span><Icon name="arrow" /></a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} Digital Backlink. <span>Precision Organic Velocity.</span> All rights reserved.</p>
                <nav className="footer-legal" aria-label="Legal links">
                    <a href="/terms-and-conditions">Terms &amp; Conditions</a>
                    <a href="/privacy-policy">Privacy Policy</a>
                </nav>
            </div> 
        </div>
    </FooterWrapper>
);

export default Footer;
