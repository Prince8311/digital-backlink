import { useRef, useState } from "react";
import { toast } from "react-toastify";
import { getApiEndpoints } from "../../Services/Api/ApiConfig";
import axiosInstance from "../../Services/Middleware/AxiosInstance";
import { AccountPageWrapper } from "../../Styles/Admin/AccountStyle";
import { UserData } from "../Context/PageContext";

const api = getApiEndpoints();
const icons = {
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    phone: "M7 3H4a2 2 0 0 0-2 2c1 9 8 16 17 17a2 2 0 0 0 2-2v-3l-5-2-2 2a16 16 0 0 1-7-7l2-2z",
    badge: "M3 5h18v14H3zM11 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM6 16a3 3 0 0 1 6 0M15 10h3m-3 4h2",
    shield: "M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3",
};

const Icon = ({ name, crossed }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={icons[name]} />
        {crossed && <path d="M3 3l18 18" />}
    </svg>
);

function PasswordField({ id, label, placeholder, value, disabled, onChange, error }) {
    const [visible, setVisible] = useState(false);
    return (
        <div className="password-field">
            <label htmlFor={id}>{label}</label>
            <div className="password-input">
                <input id={id} type={visible ? 'text' : 'password'} placeholder={placeholder}
                    value={value} disabled={disabled} required
                    autoComplete={id === 'current-password' ? id : 'new-password'}
                    onChange={onChange} aria-invalid={!!error} aria-describedby={error ? id + '-error' : undefined} />
                <button type="button" aria-label={(visible ? 'Hide ' : 'Show ') + label.toLowerCase()} onClick={() => setVisible(!visible)}>
                    <Icon name="eye" crossed={visible} />
                </button>
            </div>
            {error && <small id={id + '-error'}>{error}</small>}
        </div>
    );
}

const AccountPage = () => {
    const { userDetails: user } = UserData();
    const [password, setPassword] = useState('');
    const [confirmation, setConfirmation] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [saving, setSaving] = useState(false);
    const saveLock = useRef(false);
    const canSubmit = !!currentPassword && !!password && !!confirmation && password === confirmation;
    const changePassword = async event => {
        event.preventDefault();
        if (!canSubmit || saveLock.current) return;
        saveLock.current = true;
        setSaving(true);
        try {
            const { data } = await axiosInstance.post(api.changePassword, {
                currentPassword, newPassword: password, confirmPassword: confirmation,
            });
            if (data?.status !== 200) throw new Error(data?.message || 'Unable to change password.');
            setCurrentPassword('');
            setPassword('');
            setConfirmation('');
            toast.success(data.message || 'Password changed successfully.');
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || 'Unable to change password.');
        } finally {
            saveLock.current = false;
            setSaving(false);
        }
    };
    const initials = user.name?.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
    const details = [
        ['mail', 'Email address', user.email],
        ['phone', 'Phone number', user.phone],
        ['badge', 'User ID', user.id],
    ];
    return (
        <AccountPageWrapper>
            <div className="account-content">
                <header>
                    <span>Personal settings</span>
                    <h1>My account<em>.</em></h1>
                    <p>View your profile and manage your sign-in details.</p>
                </header>
                <div className="account-grid">
                    <section className="profile" aria-label="Your profile">
                        <div className="cover">
                            <svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                                {Array.from({ length: 24 }, (_, i) => (
                                    <path key={i} d={`M-10 ${20 + i * 5} C145 ${220 - i * 5} 245 ${-150 + i * 9} 410 ${50 + i * 3}`} />
                                ))}
                            </svg>
                            {user.status != null && <span className={user.status ? 'active' : ''}>{user.status ? 'Active' : 'Inactive'}</span>}
                        </div>
                        <div className="identity">
                            <div className="avatar" aria-hidden="true">{initials || '…'}</div>
                            <h2>{user.name || 'Loading profile…'}</h2>
                            <p>{user.type}</p>
                        </div>
                        <dl>
                            {details.map(([icon, label, value]) => (
                                <div key={icon}>
                                    <dt><Icon name={icon} />{label}</dt>
                                    <dd>{value || '—'}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                    <form className="security" aria-labelledby="password-heading" onSubmit={changePassword}>
                        <div className="security-title">
                            <Icon name="shield" />
                            <div><h2 id="password-heading">Change password</h2><p>Choose a unique password for this account.</p></div>
                        </div>
                        <PasswordField id="current-password" label="Current password" placeholder="Enter your current password"
                            value={currentPassword} disabled={saving} onChange={event => setCurrentPassword(event.target.value)} />
                        <PasswordField id="new-password" label="New password" placeholder="Enter a new password"
                            value={password} disabled={saving}
                            onChange={event => setPassword(event.target.value)} />
                        <PasswordField id="confirm-password" label="Confirm password" placeholder="Repeat your new password"
                            value={confirmation} disabled={saving}
                            onChange={event => setConfirmation(event.target.value)}
                            error={confirmation && confirmation !== password && 'Passwords do not match.'} />
                        <footer>
                            <p>Fill in all three fields and make sure your new passwords match.</p>
                            <button type="submit" disabled={!canSubmit || saving} aria-busy={saving}><Icon name="lock" />{saving ? 'Updating...' : 'Update password'}</button>
                        </footer>
                    </form>
                </div>
            </div>
        </AccountPageWrapper>
    );
}

export default AccountPage;
