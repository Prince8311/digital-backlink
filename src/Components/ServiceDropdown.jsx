import { useEffect, useRef, useState } from 'react';

export default function ServiceDropdown({ services, status }) {
    const [selected, setSelected] = useState('');
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [invalid, setInvalid] = useState(false);
    const rootRef = useRef(null);
    const buttonRef = useRef(null);
    const searchRef = useRef(null);
    const selectedService = services.find(service => String(service.id) === selected);
    const searchable = services.length > 10;
    const query = searchable ? search.trim().toLowerCase() : '';
    const filtered = services.filter(service => service.name.toLowerCase().includes(query));

    useEffect(() => {
        if (!open) return;
        searchRef.current?.focus();
        const dismiss = event => {
            if (!rootRef.current?.contains(event.target)) setOpen(false);
        };
        document.addEventListener('pointerdown', dismiss);
        return () => document.removeEventListener('pointerdown', dismiss);
    }, [open, searchable]);

    return (
        <div className="select_box" ref={rootRef}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
            onKeyDown={event => {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    setOpen(false);
                    buttonRef.current?.focus();
                }
                if (open && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
                    event.preventDefault();
                    const items = [...rootRef.current.querySelectorAll('.service-option')];
                    if (!items.length) return;
                    const index = items.indexOf(document.activeElement);
                    const next = event.key === 'ArrowDown' ? (index + 1) % items.length : (index <= 0 ? items.length - 1 : index - 1);
                    items[next]?.focus();
                }
            }}>
            <label id="contact-service-label" htmlFor="contact-service">Service Required <span>*</span></label>
            <div className="dropdown_sec">
                <button id="contact-service" type="button" className={`dropdown_btn ${selected ? '' : 'placeholder'}`}
                    ref={buttonRef} aria-expanded={open} aria-controls="contact-service-options"
                    aria-labelledby="contact-service-label contact-service-value" data-invalid={invalid}
                    aria-describedby={invalid ? 'contact-service-error' : undefined}
                    onClick={() => { setSearch(''); setOpen(!open); }}>
                    <span id="contact-service-value">{selectedService?.name || 'Choose a service'}</span>
                    <svg className={open ? 'active' : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </button>
                <select className="service-validation" name="service" value={selected} required tabIndex={-1} aria-hidden="true"
                    onChange={event => { setSelected(event.target.value); setInvalid(false); }}
                    onInvalid={event => { event.preventDefault(); setInvalid(true); buttonRef.current?.focus(); }}>
                    <option value="" disabled>Choose a service</option>
                    {services.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </select>
                <div id="contact-service-options" className={`dropdown ${open ? 'active' : ''}`} hidden={!open}>
                    <div className="dropdown_inner">
                        {searchable && <div className="search_sec">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></svg>
                            <input ref={searchRef} type="search" placeholder="Search services..." aria-label="Search services"
                                value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') event.preventDefault(); }} />
                        </div>}
                        <ul aria-label="Available services">
                            {filtered.length ? filtered.map(({ id, name }) => (
                                <li key={id}>
                                    <button type="button" className={`service-option ${selected === String(id) ? 'active' : ''}`} aria-pressed={selected === String(id)}
                                        onClick={() => { setSelected(String(id)); setInvalid(false); setOpen(false); buttonRef.current?.focus(); }}>{name}</button>
                                </li>
                            )) : <li className="empty_message" role="status">
                                {status || (query ? 'No services found' : 'No service available')}
                            </li>}
                        </ul>
                    </div>
                </div>
            </div>
            {invalid && <p className="service-error" id="contact-service-error" role="alert">Please choose a service.</p>}
        </div>
    );
}
