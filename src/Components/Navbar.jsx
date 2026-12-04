import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NavbarWrapper } from "../Styles/LayoutStyle";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { pathname, hash } = useLocation();
    const links = ["Services", "Backlinks & SEO", "Case Studies", "About", "Team", "Pricing"];
    return (
        <NavbarWrapper onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); document.getElementById('navigation-toggle')?.focus(); } }}>
            <div className="navbar-inner">
                <a className="brand" href="/" aria-label="Digital Backlink home">
                    <img src={`${process.env.PUBLIC_URL}/images/logo.png`} alt="" />
                    <strong className="brand-wordmark"><span className="brand-digital">DIGITAL</span><span className="brand-backlink">Backlink<span className="brand-accent" aria-hidden="true">.</span></span></strong>
                </a>
                <nav id="primary-navigation" className={open ? "navigation is-open" : "navigation"} aria-label="Main navigation">
                    {links.map(label => {
                        const targetHash = label === 'Services' ? '' : `#${label.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`;
                        const isActive = pathname === '/' && hash === targetHash;
                        return <Link key={label} className={isActive ? 'active' : ''} aria-current={isActive ? (targetHash ? 'location' : 'page') : undefined} to={`/${targetHash}`} onClick={() => setOpen(false)}>{label}</Link>;
                    })}
                </nav>
                <div className="navbar-actions">
                    <button id="navigation-toggle" className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d={open ? 'M6 6l12 12M6 18 18 6' : 'M4 6h16M4 12h16M4 18h16'} /></svg>
                    </button>
                    <a className="audit-button" href="#seo-audit">Get Free SEO Audit <span aria-hidden="true">➜</span></a>
                </div>
            </div>
        </NavbarWrapper>
    );
}

export default Navbar;
