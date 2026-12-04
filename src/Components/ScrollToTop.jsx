import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
    const { pathname, hash, key } = useLocation();

    useEffect(() => {
        const frame = window.requestAnimationFrame(() => {
            const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
            if (hash) {
                const target = document.getElementById(decodeURIComponent(hash.slice(1)));
                if (target) {
                    const headerHeight = document.querySelector('.top_section')?.getBoundingClientRect().height || 0;
                    window.scrollTo({ top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerHeight - 16), behavior });
                    return;
                }
            }
            window.scrollTo({ top: 0, behavior: pathname === '/' ? behavior : 'auto' });
        });
        return () => window.cancelAnimationFrame(frame);
    }, [pathname, hash, key]);

    return null;
};

export default ScrollToTop;
