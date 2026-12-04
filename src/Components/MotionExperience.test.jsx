import { fireEvent, render, screen, act } from '@testing-library/react';
import MotionExperience from './MotionExperience';

beforeEach(() => {
    jest.useFakeTimers();
    window.matchMedia = jest.fn(() => ({ matches: false, addEventListener: jest.fn(), removeEventListener: jest.fn() }));
    window.ResizeObserver = class { observe() {} disconnect() {} };
    window.scrollTo = jest.fn();
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 3000 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 1000 });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

afterEach(() => { jest.useRealTimers(); });

test('reports the actual scroll position and remaining distance', () => {
    render(<MotionExperience />);
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 1000 });
    fireEvent.scroll(window);
    act(() => { jest.advanceTimersByTime(20); });
    expect(screen.getByRole('button')).toHaveAccessibleName('50% scrolled, 50% remaining. Back to top');
    expect(screen.getByRole('button')).not.toHaveClass('is-complete');
});

test('changes to an up button only at the bottom and resets after returning', () => {
    render(<MotionExperience />);
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 1995 });
    fireEvent.scroll(window);
    act(() => { jest.advanceTimersByTime(20); });
    expect(screen.getByRole('button')).not.toHaveClass('is-complete');
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 2000 });
    fireEvent.scroll(window);
    act(() => { jest.advanceTimersByTime(20); });
    expect(screen.getByRole('button', { name: 'Back to top' })).toHaveClass('is-complete');
    fireEvent.click(screen.getByRole('button', { name: /Back to top/ }));
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'smooth' });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
    fireEvent.scroll(window);
    act(() => { jest.advanceTimersByTime(20); });
    expect(screen.getByRole('button')).not.toHaveClass('is-complete');
    expect(screen.getByRole('button')).toHaveAccessibleName('0% scrolled, 100% remaining. Back to top');
});

test('returns immediately when reduced motion is requested', () => {
    window.matchMedia = jest.fn(() => ({ matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn() }));
    render(<MotionExperience />);
    fireEvent.click(screen.getByRole('button'));
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'instant' });
});

test('hides navigation for short pages and cleans up global styles on unmount', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 1000 });
    const { unmount } = render(<MotionExperience />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    unmount();
    expect(document.documentElement).not.toHaveClass('has-scroll-navigator');
});
