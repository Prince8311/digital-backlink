import { useLayoutEffect } from 'react';

// Content stays visible if motion is disabled or IntersectionObserver is unavailable.
export default function useScrollReveal(pageRef) {
    useLayoutEffect(() => {
        const page = pageRef.current;
        if (!page || !('IntersectionObserver' in window)) return;
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const selector = [
            '.services-heading', '.service-card', '.services-bottom',
            '.about-copy', '.purpose-intro', '.purpose-card',
            '.difference-heading', '.difference-card',
            '.approach-heading', '.approach-note',
            '.team-heading', '.team-card', '.process-heading',
            '.contact-cta-panel', '.contact-heading', '.contact-info', '.contact-form',
        ].join(',');
        const elements = [...page.querySelectorAll(selector)];
        const steps = [...page.querySelectorAll('.approach-step')];
        const visibleSteps = new Set();
        let stepObserver;
        let stepTimer;
        let nextStep = 0;
        let playing = false;
        const playNextStep = () => {
            if (playing || !visibleSteps.has(steps[nextStep])) return;
            const step = steps[nextStep];
            playing = true;
            step.classList.add('step-playing');
            stepTimer = window.setTimeout(() => {
                nextStep += 1;
                playing = false;
                playNextStep();
            }, 1000);
        };
        let observer;

        const reveal = element => {
            element.classList.remove('reveal-pending');
            element.classList.add('reveal-visible');
            observer?.unobserve(element);
        };
        const configure = () => {
            observer?.disconnect();
            stepObserver?.disconnect();
            window.clearTimeout(stepTimer);
            playing = false;
            nextStep = 0;
            visibleSteps.clear();
            steps.forEach(step => step.classList.remove('step-pending', 'step-playing'));
            if (preference.matches) {
                elements.forEach(element => element.classList.remove('reveal-pending', 'reveal-visible'));
                return;
            }
            stepObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) visibleSteps.add(entry.target);
                    else visibleSteps.delete(entry.target);
                });
                playNextStep();
            }, { threshold: 0.12 });
            steps.forEach(step => {
                step.classList.add('step-pending');
                stepObserver.observe(step);
            });
            observer = new IntersectionObserver(entries => {
                entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target); });
            }, { threshold: 0.08 });
            elements.forEach(element => {
                if (element.classList.contains('reveal-visible')) return;
                // Stagger by column so later rows never wait through a long delay.
                const siblings = [...element.parentElement.children];
                const column = siblings.filter(sibling => sibling !== element && sibling.offsetTop === element.offsetTop && sibling.offsetLeft < element.offsetLeft).length;
                element.style.setProperty('--reveal-delay', `${Math.min(column, 3) * 130}ms`);
                element.classList.add('reveal-pending');
                observer.observe(element);
            });
        };
        const onFocus = event => {
            const target = event.target.closest('.reveal-pending');
            if (target) reveal(target);
        };
        configure();
        preference.addEventListener('change', configure);
        page.addEventListener('focusin', onFocus);
        return () => {
            observer?.disconnect();
            stepObserver?.disconnect();
            window.clearTimeout(stepTimer);
            steps.forEach(step => step.classList.remove('step-pending', 'step-playing'));
            preference.removeEventListener('change', configure);
            page.removeEventListener('focusin', onFocus);
            elements.forEach(element => {
                element.classList.remove('reveal-pending', 'reveal-visible');
                element.style.removeProperty('--reveal-delay');
            });
        };
    }, [pageRef]);
}
