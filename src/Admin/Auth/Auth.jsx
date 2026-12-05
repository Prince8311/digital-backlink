import { useState } from 'react';
import { Link } from 'react-router-dom';
import OtpInput from 'react-otp-input';
import { AuthPageWrapper } from '../../Styles/Admin/AuthStyle';
import { toast } from 'react-toastify';
import { getApiEndpoints } from '../../Services/Api/ApiConfig';
import axiosInstance from '../../Services/Middleware/AxiosInstance';
import ButtonLoader from '../Components/Loader/ButtonLoader';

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
    const api = getApiEndpoints();
    const [step, setStep] = useState('credentials');
    const [identity, setIdentity] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [otp, setOtp] = useState('');
    const [isButtonLoading, setIsButtonLoading] = useState(false);

    const [loginUser, setLoginUser] = useState(null);
    const credentialsComplete = Boolean(identity.trim() && password.trim());
    const otpComplete = /^\d{6}$/.test(otp);
    const maskedEmail = loginUser?.email.replace(/^([^@]+)@/, (_, name) => `${name.slice(0, Math.min(3, Math.max(1, name.length - 1)))}****@`) || '';

    const resetForm = () => {
        if (isButtonLoading) return;
        setStep('credentials');
        setLoginUser(null);
        setPassword('');
        setOtp('');
    };

    const handleLoginStep1 = async event => {
        event.preventDefault();
        if (!credentialsComplete || isButtonLoading) return;
        setIsButtonLoading(true);
        try {
            const { data } = await axiosInstance.post(api.loginStep1, { username: identity.trim(), password });
            if (data.status !== 200) throw new Error(data.message || 'Unable to send the verification code.');
            if (data.userId == null || typeof data.email !== 'string' || !data.email.includes('@')) throw new Error('The login response is missing your user ID or email. Please try again.');
            setLoginUser({ userId: data.userId, email: data.email });
            toast.success(data.message || 'OTP has been sent to your email.');
            setOtp('');
            setPassword('');
            setShowPassword(false);
            setStep('otp');
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            toast.error(message);
        } finally {
            setIsButtonLoading(false);
        }
    };

    const handleLoginStep2 = async event => {
        event.preventDefault();
        if (!otpComplete || !loginUser || isButtonLoading) return;
        setIsButtonLoading(true);
        try {
            const { data } = await axiosInstance.post(api.loginStep2, { userId: loginUser.userId, otp });
            if (data.status !== 200) throw new Error(data.message || 'Unable to verify the code. Please try again.');
            toast.success(data.message || 'Your verification code was accepted.');
            setOtp('');
            setStep('complete');
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            toast.error(message);
        } finally {
            setIsButtonLoading(false);
        }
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
                        <h2>{step === 'credentials' ? 'Welcome back.' : step === 'otp' ? 'Check your inbox.' : 'Verification complete.'}</h2>
                        {step === 'credentials' ? <>
                            <p className="auth-description">Sign in to your Digital Backlink workspace.</p>
                            <form onSubmit={handleLoginStep1}>
                                <label htmlFor="auth-identity">Email or phone number</label>
                                <div className="auth-input-wrap"><AuthIcon name="user" /><input id="auth-identity" name="username" autoComplete="username" placeholder="Enter your email or phone" value={identity} onChange={event => setIdentity(event.target.value)} required maxLength={254} /></div>
                                <label htmlFor="auth-password">Password</label>
                                <div className="auth-input-wrap"><AuthIcon name="lock" /><input id="auth-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={event => setPassword(event.target.value)} required maxLength={128} /><button className="auth-password-toggle" type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}><AuthIcon name={showPassword ? 'eye-off' : 'eye'} /></button></div>
                                <button className={`auth-primary${isButtonLoading ? ' loading' : ''}`} type="submit" disabled={!credentialsComplete || isButtonLoading} aria-busy={isButtonLoading} aria-label={isButtonLoading ? 'Sending verification code' : 'Continue'}>{isButtonLoading ? <ButtonLoader /> : 'Continue'}</button>
                            </form>
                        </> : step === 'otp' ? <>
                            <p className="auth-description" id="otp-description">Enter the 6 digit code sent to your mail <strong>{maskedEmail}</strong></p>
                            <form onSubmit={handleLoginStep2}>
                                <label id="otp-label">Verification code</label>
                                <div role="group" aria-labelledby="otp-label" aria-describedby="otp-description">
                                    <OtpInput value={otp} onChange={value => { if (/^\d{0,6}$/.test(value)) setOtp(value); }} numInputs={6} inputType="tel" shouldAutoFocus containerStyle="auth-otp" inputStyle="auth-otp-digit" renderInput={(props, index) => <input {...props} disabled={isButtonLoading} aria-label={`Digit ${index + 1}`} autoComplete={index === 0 ? 'one-time-code' : 'off'} inputMode="numeric" pattern="[0-9]" required />} />
                                </div>
                                <button className={`auth-primary${isButtonLoading ? ' loading' : ''}`} type="submit" disabled={!otpComplete || isButtonLoading} aria-busy={isButtonLoading} aria-label={isButtonLoading ? 'Verifying code' : 'Verify code'}>{isButtonLoading ? <ButtonLoader /> : 'Verify code'}</button>
                                <p className="auth-resend">Didn't receive a code? Check your spam folder or go back to sign in to request another.</p>
                                <button className="auth-back" type="button" disabled={isButtonLoading} onClick={resetForm}>Back to sign in</button>
                            </form>
                        </> : <>
                            <p className="auth-description">Your email verification was successful.</p>
                            <button className="auth-primary" type="button" onClick={resetForm}>Back to sign in</button>
                        </>}
                        <p className="auth-demo"><AuthIcon name="shield" />Secure access with email verification.</p>
                    </div>
                    <footer className="auth-main-footer">Digital Backlink <span>ADMIN WORKSPACE</span></footer>
                </main>
            </div>
        </AuthPageWrapper>
    );
}

export default AuthPage;
