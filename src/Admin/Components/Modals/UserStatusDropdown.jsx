import { useEffect, useId, useRef, useState } from 'react';
import { UserStatusDropdownWrapper } from '../../../Styles/Admin/UserStatusDropdownStyle';

const statuses = ['Active', 'Inactive'];

export default function UserStatusDropdown({ value, onChange, disabled = false, filter = false }) {
    const id = useId();
    const options = filter ? ['All', ...statuses] : statuses;
    const optionLabel = status => status === 'All' ? 'All statuses' : status;
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {
        if (!open) return;
        const dismiss = event => {
            if (!rootRef.current?.contains(event.target)) setOpen(false);
        };
        document.addEventListener('pointerdown', dismiss);
        return () => document.removeEventListener('pointerdown', dismiss);
    }, [open]);

    return (
        <UserStatusDropdownWrapper ref={rootRef} className={filter ? 'users-status-filter' : undefined}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
            onKeyDown={event => {
                if (open && event.key === 'Escape') {
                    event.preventDefault();
                    event.stopPropagation();
                    setOpen(false);
                    buttonRef.current?.focus();
                }
                if (open && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
                    event.preventDefault();
                    const items = [...rootRef.current.querySelectorAll('.service-option')];
                    const index = items.indexOf(document.activeElement);
                    const next = event.key === 'ArrowDown' ? (index + 1) % items.length : (index <= 0 ? items.length - 1 : index - 1);
                    items[next]?.focus();
                }
            }}>
            <div className="select_box">
                {!filter && <label id={`${id}-label`} htmlFor={id}>Status <span>*</span></label>}
                <div className="dropdown_sec">
                    <button disabled={disabled} id={id} type="button" className="dropdown_btn" ref={buttonRef}
                        aria-expanded={open} aria-controls={`${id}-options`}
                        aria-label={filter ? 'Filter users by status' : undefined}
                        aria-labelledby={filter ? undefined : `${id}-label ${id}-value`}
                        onClick={() => setOpen(current => !current)}>
                        <span id={`${id}-value`}>{optionLabel(value)}</span>
                        <svg className={open ? 'active' : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                    <div id={`${id}-options`} className={`dropdown ${open ? 'active' : ''}`} hidden={!open}>
                        <div className="dropdown_inner">
                            <ul aria-label="Available statuses">
                                {options.map(status => (
                                    <li key={status}>
                                        <button disabled={disabled} type="button" className={`service-option ${value === status ? 'active' : ''}`} aria-pressed={value === status}
                                            onClick={() => { onChange(status); setOpen(false); buttonRef.current?.focus(); }}>{optionLabel(status)}</button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </UserStatusDropdownWrapper>
    );
}
