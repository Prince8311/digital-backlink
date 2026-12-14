import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NavbarWrapper } from "../Styles/LayoutStyle";

const links = [
    ['Backlinks & SEO', 'backlinks-seo'], ['Services', 'services'],
    ['Why Us', 'why-us'], ['About', 'about'], ['Our Process', 'our-process'],
    ['Team', 'team'], ['Contact', 'contact'],
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();
    const [activeId, setActiveId] = useState('backlinks-seo');

    useEffect(() => {
        if (pathname !== '/') return;
        const header = document.querySelector('.top_section');
        const sections = document.querySelectorAll(links.map(([, id]) => '#' + id).join(','));
        let frame;
        const update = () => {
            frame = null;
            const headerBottom = header?.getBoundingClientRect().bottom || 0;
            const marker = headerBottom + (window.innerHeight - headerBottom) * .3;
            // Keep the previous selection through sections without a menu link.
            let current = 'backlinks-seo';
            for (const section of sections) {
                if (section.getBoundingClientRect().top > marker) break;
                current = section.id;
            }
            setActiveId(current);
        };
        const schedule = () => {
            if (frame == null) frame = requestAnimationFrame(update);
        };
        schedule();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        const observer = new ResizeObserver(schedule);
        sections.forEach(section => observer.observe(section));
        return () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [pathname]);
    return (
        <NavbarWrapper onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); document.getElementById('navigation-toggle')?.focus(); } }}>
            <div className="navbar-inner">
                <a className="brand" href="/" aria-label="Digital Backlink home">
                    <img src={`${process.env.PUBLIC_URL}/images/logo.png`} alt="" />
                    <strong className="brand-wordmark"><span className="brand-digital">DIGITAL</span><span className="brand-backlink">Backlink<span className="brand-accent" aria-hidden="true">.</span></span></strong>
                </a>
                <nav id="primary-navigation" className={open ? "navigation is-open" : "navigation"} aria-label="Main navigation">
                    {links.map(([label, id]) => {
                        const isActive = pathname === '/' && activeId === id;
                        return <Link key={id} className={isActive ? 'active' : ''} aria-current={isActive ? 'location' : undefined} to={`/#${id}`} onClick={() => setOpen(false)}>{label}</Link>;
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
