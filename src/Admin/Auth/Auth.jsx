import { useState } from 'react';
import { Link } from 'react-router-dom';
import OtpInput from 'react-otp-input';
import { AuthPageWrapper } from '../../Styles/Admin/AuthStyle';

const AuthIcon = ({ name, ...props }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
        {name === 'user' && <><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></>}
        {name === 'lock' && <><rect x="5" y="10" width="14" height="11" rx="3" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" /></>}
        {name === 'mail' && <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>}
        {(name === 'eye' || name === 'eye-off') && <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />{name === 'eye-off' && <path d="m3 3 18 18" />}</>}
        {name === 'shield' && <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" /><path d="m8 12 3 3 5-6" /></>}
    </svg>
);

const AuthPage = () => {
    const [step, setStep] = useState('credentials');
    const [identity, setIdentity] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');

    const submitCredentials = event => {
        event.preventDefault();
        const value = identity.trim();
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        const isPhone = /^\+?[\d\s()-]+$/.test(value) && /^\+?\d{7,15}$/.test(value.replace(/[\s()-]/g, ''));
        if (!isEmail && !isPhone) {
            setError('Enter a valid email address or phone number.');
            return;
        }
        setError('');
        setPassword('');
        setShowPassword(false);
        setStep('otp');
    };
    const resetForm = () => {
        setStep('credentials');
        setOtp('');
        setError('');
        setNotice('');
    };

    return (
        <AuthPageWrapper>
            <div className="auth-shell">
                <aside className="auth-story">
                    <Link className="auth-brand" to="/" aria-label="Digital Backlink home">
                        <span className="auth-brand-mark"><AuthIcon name="shield" /></span>
                        <span><strong>DIGITAL<span>.</span></strong><small>BACKLINK</small></span>
                    </Link>
                    <div className="auth-story-heading">
                        <span className="auth-eyebrow">DIGITAL BACKLINK ADMIN</span>
                        <h1>Your next chapter.<br /><em>One secure sign-in.</em></h1>
                        <p>A dedicated space to manage your digital presence and keep your next move in focus.</p>
                    </div>
                    <div className="auth-art-stage">
                        <div className="auth-art-orbit" aria-hidden="true" />
                        <img className="auth-art" src={`${process.env.PUBLIC_URL}/images/secure-authentication.png`} alt="Illustration of a shield connecting account credentials and verification tools" width="1672" height="941" decoding="async" />
                        <div className="auth-art-caption" aria-hidden="true"><AuthIcon name="shield" /><span>Account access<small>A connected workspace</small></span><span className="auth-art-chip">01 — 02</span></div>
                    </div>
                    <div className="auth-story-footer"><AuthIcon name="shield" /><span>Your workspace. Your possibilities.</span><span className="auth-footer-line" /></div>
                </aside>
                <main className="auth-main">
                    <Link className="auth-back-home" to="/">Back to website</Link>
                    <div className="auth-form-wrap">
                        <div className="auth-progress" aria-label={`Step ${step === 'credentials' ? '1' : '2'} of 2`}><span className="is-active" /><span className={step !== 'credentials' ? 'is-active' : ''} /></div>
                        <span className="auth-step">{step === 'credentials' ? '01 / ACCOUNT ACCESS' : '02 / EMAIL VERIFICATION'}</span>
                        <div className="auth-form-icon"><AuthIcon name={step === 'credentials' ? 'lock' : step === 'complete' ? 'shield' : 'mail'} /></div>
                        <h2>{step === 'credentials' ? 'Welcome back.' : step === 'otp' ? 'Check your inbox.' : 'Demo complete.'}</h2>
                        {step === 'credentials' ? <>
                            <p className="auth-description">Sign in to your Digital Backlink workspace.</p>
                            <form onSubmit={submitCredentials}>
                                <label htmlFor="auth-identity">Email or phone number</label>
                                <div className="auth-input-wrap"><AuthIcon name="user" /><input id="auth-identity" name="username" autoComplete="username" placeholder="Enter your email or phone" value={identity} onChange={event => { setIdentity(event.target.value); setError(''); }} required maxLength={254} aria-invalid={Boolean(error)} aria-describedby={error ? 'auth-error' : undefined} /></div>
                                <label htmlFor="auth-password">Password</label>
                                <div className="auth-input-wrap"><AuthIcon name="lock" /><input id="auth-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={event => setPassword(event.target.value)} required maxLength={128} /><button className="auth-password-toggle" type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}><AuthIcon name={showPassword ? 'eye-off' : 'eye'} /></button></div>
                                {error && <p className="auth-error" id="auth-error" role="alert">{error}</p>}
                                <button className="auth-primary" type="submit">Continue</button>
                            </form>
                        </> : step === 'otp' ? <>
                            <p className="auth-description" id="otp-description">Enter the 6 digit code sent to your mail <strong>sou**zac@gmail.com</strong></p>
                            <form onSubmit={event => { event.preventDefault(); if (/^\d{6}$/.test(otp)) { setNotice(''); setStep('complete'); } }}>
                                <label id="otp-label">Verification code</label>
                                <div role="group" aria-labelledby="otp-label" aria-describedby="otp-description">
                                    <OtpInput value={otp} onChange={value => { if (/^\d{0,6}$/.test(value)) setOtp(value); }} numInputs={6} inputType="tel" shouldAutoFocus containerStyle="auth-otp" inputStyle="auth-otp-digit" renderInput={(props, index) => <input {...props} aria-label={`Digit ${index + 1}`} autoComplete={index === 0 ? 'one-time-code' : 'off'} inputMode="numeric" pattern="[0-9]" required />} />
                                </div>
                                <button className="auth-primary" type="submit" disabled={otp.length !== 6}>Verify code</button>
                                <p className="auth-resend">Didn't receive a code? <button type="button" onClick={() => setNotice('This is a static demo. No email is sent; enter any six digits to preview verification.')}>Resend code</button></p>
                                <button className="auth-back" type="button" onClick={resetForm}>Back to sign in</button>
                            </form>
                        </> : <>
                            <p className="auth-description">You've previewed the sign-in flow. No account has been authenticated.</p>
                            <button className="auth-primary" type="button" onClick={resetForm}>Back to sign in</button>
                        </>}
                        <p className="auth-notice" role="status">{notice || (step === 'complete' ? 'Static verification preview completed.' : '')}</p>
                        <p className="auth-demo"><AuthIcon name="shield" />Design preview only. No credentials are submitted or codes emailed.</p>
                    </div>
                    <footer className="auth-main-footer">Digital Backlink <span>ADMIN WORKSPACE</span></footer>
                </main>
            </div>
        </AuthPageWrapper>
    );
}

export default AuthPage;
