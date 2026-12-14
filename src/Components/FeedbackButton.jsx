import { useRef, useState } from 'react';

const ratings = ['Poor', 'Fair', 'Good', 'Great', 'Excellent'];

export default function FeedbackButton() {
    const dialog = useRef(null);
    const [rating, setRating] = useState(0);
    const [preview, setPreview] = useState(0);
    const [celebrating, setCelebrating] = useState(false);
    const active = preview || rating;

    function openDraft(event) {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const body = [
            'Rating: ' + rating + '/5',
            'Name: ' + fields.get('name'),
            'Email: ' + fields.get('email'),
            '', fields.get('message'),
        ].join('\r\n');
        window.location.href = 'mailto:contact.digitalbacklink@gmail.com?subject=Website%20feedback&body=' + encodeURIComponent(body);
    }

    return (
        <>
            <button className="feedback-launch" type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H9l-6 3V6a3 3 0 0 1 2-3Z M8 12q4 5 8 0 M9 8v1 M15 8v1" />
                </svg>
                Feedback
            </button>
            <dialog ref={dialog} className="feedback-dialog" aria-labelledby="feedback-title" onClose={() => { setPreview(0); setCelebrating(false); }}>
                <button className="feedback-close" type="button" aria-label="Close feedback" onClick={() => dialog.current.close()}>&times;</button>
                <h2 id="feedback-title">Share your feedback</h2>
                <form onSubmit={openDraft}>
                    <fieldset>
                        <legend>How was your experience?</legend>
                        <div className="feedback-stars" data-celebrating={celebrating} onMouseLeave={() => setPreview(0)}>
                            {ratings.map((label, index) => (
                                <label key={label} data-lit={index < active} onMouseEnter={() => setPreview(index + 1)}
                                    style={{ '--pop-delay': `${index * 60}ms` }}>
                                    <input type="radio" name="rating" required value={index + 1}
                                        aria-label={`${index + 1} out of 5, ${label}`}
                                        checked={rating === index + 1}
                                        onChange={() => {
                                            setRating(index + 1);
                                            setPreview(0);
                                            setCelebrating(index === 4 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
                                        }} />
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="m12 2 3 6.3 7 1-5 5 .95 7L12 18l-6 3.3 1-7-5-5 7-1Z" />
                                    </svg>
                                    {celebrating && <span className="rating-sparkles" aria-hidden="true"
                                        onAnimationEnd={index === 4 ? () => setCelebrating(false) : undefined} />}
                                </label>
                            ))}
                        </div>
                        <strong>{active ? ratings[active - 1] + '  ' + active + '/5' : 'Choose a star'}</strong>
                    </fieldset>
                    <div className="contact-fields">
                        <label>Name <span>*</span><input name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label>
                        <label>Email Address <span>*</span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} /></label>
                        <label className="contact-message">Your Feedback <span>*</span><textarea name="message" rows={4} placeholder="What worked well? What could we improve?" required maxLength={1000} /></label>
                    </div>
                    <button className="contact-submit" type="submit">Send Feedback <span aria-hidden="true">↗</span></button>
                </form>
            </dialog>
        </>
    );
}
