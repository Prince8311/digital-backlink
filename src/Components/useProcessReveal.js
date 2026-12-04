import { useLayoutEffect } from 'react';

export default function useProcessReveal(pageRef) {
    useLayoutEffect(() => {
        const grid = pageRef.current?.querySelector('.process-grid');
        if (!grid || !('IntersectionObserver' in window)) return;
        const cards = [...grid.querySelectorAll('.process-card')];
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const visible = new Set();
        let observer;
        let timer;
        let index = 0;
        let running = false;

        const play = () => {
            const card = cards[index];
            if (!card || running || !visible.has(card)) return;
            running = true;
            // Layout offsets stay stable while the preceding card animates.
            const previous = cards[index - 1];
            card.style.setProperty('--process-from-x', `${previous ? previous.offsetLeft - card.offsetLeft : 0}px`);
            card.style.setProperty('--process-from-y', `${previous ? previous.offsetTop - card.offsetTop : 24}px`);
            card.classList.add('process-entering');
            observer.unobserve(card);
            timer = window.setTimeout(() => {
                index += 1;
                running = false;
                play();
            }, 800);
        };
        const reset = () => {
            observer?.disconnect();
            window.clearTimeout(timer);
            visible.clear();
            cards.forEach(card => {
                card.classList.remove('process-waiting', 'process-entering');
                ['--process-from-x', '--process-from-y', '--process-layer'].forEach(property => card.style.removeProperty(property));
            });
        };
        const configure = () => {
            reset();
            index = 0;
            running = false;
            if (preference.matches) return;
            observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) visible.add(entry.target);
                    else visible.delete(entry.target);
                });
                play();
            }, { threshold: 0.1 });
            cards.forEach((card, position) => {
                card.style.setProperty('--process-layer', cards.length - position);
                card.classList.add('process-waiting');
                observer.observe(card);
            });
        };
        configure();
        preference.addEventListener('change', configure);
        return () => {
            reset();
            preference.removeEventListener('change', configure);
        };
    }, [pageRef]);
}
