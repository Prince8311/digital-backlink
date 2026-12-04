import { useEffect, useRef, useState } from 'react';
import '../Styles/MotionExperience.css';

const clamp = (value) => Math.min(1, Math.max(0, value));
const scrollExtent = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

export default function MotionExperience() {
    const cursor = useRef(null);
    const halo = useRef(null);
    const ripple = useRef(null);
    const [progress, setProgress] = useState(0);
    const [scrollable, setScrollable] = useState(false);
    const [atBottom, setAtBottom] = useState(false);

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const extent = scrollExtent();
            setScrollable(extent > 1);
            setAtBottom(extent > 1 && window.scrollY >= extent - 1);
            setProgress(extent ? clamp(window.scrollY / extent) : 0);
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        const observer = new ResizeObserver(schedule);
        observer.observe(document.body);
        observer.observe(document.documentElement);
        document.documentElement.classList.add('has-scroll-navigator');
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        update();
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            document.documentElement.classList.remove('has-scroll-navigator');
        };
    }, []);

    useEffect(() => {
        const media = window.matchMedia('(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)');
        let frame = 0;
        let x = 0, y = 0, hx = 0, hy = 0;
        let visible = false;
        let clickAnimation;
        const hide = () => {
            visible = false;
            if (cursor.current) cursor.current.dataset.visible = 'false';
            document.documentElement.classList.remove('has-motion-cursor');
            cancelAnimationFrame(frame);
            frame = 0;
        };
        const animate = () => {
            hx += (x - hx) * 0.2;
            hy += (y - hy) * 0.2;
            halo.current.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
            if (Math.abs(x - hx) + Math.abs(y - hy) > 0.1) frame = requestAnimationFrame(animate);
            else frame = 0;
        };
        const move = (event) => {
            if (!media.matches || event.pointerType === 'touch') return hide();
            x = event.clientX;
            y = event.clientY;
            const target = event.target;
            if (!(target instanceof Element) || target.closest('input, textarea, select, [contenteditable="true"], iframe')) return hide();
            if (!visible) { hx = x; hy = y; }
            visible = true;
            cursor.current.dataset.visible = 'true';
            cursor.current.dataset.interactive = Boolean(target.closest('a, button, summary, [role="button"], [role="slider"]'));
            cursor.current.style.setProperty('--cursor-x', `${x}px`);
            cursor.current.style.setProperty('--cursor-y', `${y}px`);
            document.documentElement.classList.add('has-motion-cursor');
            if (!frame) frame = requestAnimationFrame(animate);
        };
        const click = (event) => {
            if (!visible || !media.matches || event.button !== 0) return;
            ripple.current.style.left = `${event.clientX}px`;
            ripple.current.style.top = `${event.clientY}px`;
            clickAnimation?.cancel();
            clickAnimation = ripple.current.animate([
                { transform: 'translate(-50%, -50%) scale(.4)', opacity: .75 },
                { transform: 'translate(-50%, -50%) scale(2.5)', opacity: 0 },
            ], { duration: 550, easing: 'cubic-bezier(.16, 1, .3, 1)' });
        };
        const leave = (event) => { if (!event.relatedTarget) hide(); };
        window.addEventListener('pointermove', move, { passive: true });
        window.addEventListener('pointerdown', click, { passive: true });
        window.addEventListener('pointerout', leave);
        window.addEventListener('blur', hide);
        document.addEventListener('visibilitychange', hide);
        media.addEventListener('change', hide);
        return () => {
            hide();
            clickAnimation?.cancel();
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerdown', click);
            window.removeEventListener('pointerout', leave);
            window.removeEventListener('blur', hide);
            document.removeEventListener('visibilitychange', hide);
            media.removeEventListener('change', hide);
        };
    }, []);

    const seek = (fraction, smooth = false) => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: clamp(fraction) * scrollExtent(), behavior: smooth && !reduced ? 'smooth' : 'instant' });
    };
    const percent = atBottom ? 100 : Math.min(99, Math.round(progress * 100));

    return <>
        <div className="motion-cursor" ref={cursor} aria-hidden="true">
            <div className="motion-cursor-dot" />
            <div className="motion-cursor-follow" ref={halo}><div className="motion-cursor-halo" /></div>
            <div className="motion-cursor-ripple" ref={ripple} />
        </div>
        {scrollable && <aside className="scroll-navigator" aria-label="Page navigation">
            <button className={`scroll-orb${atBottom ? ' is-complete' : ''}`} onClick={() => seek(0, true)}
                aria-label={atBottom ? 'Back to top' : `${percent}% scrolled, ${100 - percent}% remaining. Back to top`}
                title={atBottom ? 'Back to top' : `${percent}% scrolled, ${100 - percent}% remaining`}>
                <svg className="scroll-orb-ring" viewBox="0 0 64 64" aria-hidden="true">
                    <defs><linearGradient id="scroll-orb-gradient" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#35e4ef" /><stop offset=".5" stopColor="#4994ff" /><stop offset="1" stopColor="#9b80ff" /></linearGradient></defs>
                    <circle className="scroll-orb-track" cx="32" cy="32" r="29" />
                    <circle className="scroll-orb-fill" cx="32" cy="32" r="29" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - (atBottom ? 100 : progress * 100)} />
                </svg>
                <span className="scroll-orb-value" aria-hidden="true">{percent}<small>%</small></span>
                <span className="scroll-orb-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
                </span>
            </button>
        </aside>}

    </>;
}
