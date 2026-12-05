import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import AuthPage from './Auth';
import { toast } from 'react-toastify';
import axiosInstance from '../../Services/Middleware/AxiosInstance';

jest.mock('react-router-dom', () => ({ Link: ({ children }) => <span>{children}</span> }));
// Keep behavior tests independent of CSS selectors unsupported by JSDOM.
jest.mock('../../Styles/Admin/AuthStyle', () => ({ AuthPageWrapper: ({ children }) => <div>{children}</div> }));
jest.mock('../../Services/Middleware/AxiosInstance', () => ({ post: jest.fn() }));
jest.mock('react-toastify', () => ({ toast: { error: jest.fn(), success: jest.fn() } }));

beforeEach(() => jest.clearAllMocks());

const enterCredentials = () => {
    fireEvent.change(screen.getByLabelText('Email or phone number'), { target: { value: 'admin' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'test-password' } });
};

test('uses returned identity, masks email, and submits all six OTP digits with a loader', async () => {
    let resolveCredentials;
    axiosInstance.post.mockImplementationOnce(() => new Promise(resolve => { resolveCredentials = resolve; }));
    render(<AuthPage />);
    expect(screen.getByRole('button', { name: 'Continue' })).toBeDisabled();
    fireEvent.change(screen.getByLabelText('Email or phone number'), { target: { value: 'admin' } });
    expect(screen.getByRole('button', { name: 'Continue' })).toBeDisabled();
    enterCredentials();
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByRole('button', { name: 'Sending verification code' })).toBeDisabled();
    resolveCredentials({ data: { status: 200, userId: 1, email: 'sourishmondal.vizac@gmail.com' } });
    expect(await screen.findByText('sou****@gmail.com')).toBeInTheDocument();
    expect(axiosInstance.post).toHaveBeenNthCalledWith(1, expect.stringContaining('login-step-1'), { username: 'admin', password: 'test-password' });
    expect(screen.getByRole('button', { name: 'Verify code' })).toBeDisabled();
    '084402'.split('').forEach((digit, index) => fireEvent.change(screen.getByLabelText(`Digit ${index + 1}`), { target: { value: digit } }));
    let resolveOtp;
    axiosInstance.post.mockImplementationOnce(() => new Promise(resolve => { resolveOtp = resolve; }));
    fireEvent.click(screen.getByRole('button', { name: 'Verify code' }));
    expect(screen.getByRole('button', { name: 'Verifying code' })).toBeDisabled();
    expect(axiosInstance.post).toHaveBeenNthCalledWith(2, expect.stringContaining('login-step-2'), { userId: 1, otp: '084402' });
    resolveOtp({ data: { status: 200 } });
    expect(await screen.findByText('Verification complete.')).toBeInTheDocument();
});

test('a failed credentials request stays on sign in and restores the button', async () => {
    axiosInstance.post.mockRejectedValueOnce(new Error('Invalid credentials'));
    render(<AuthPage />);
    enterCredentials();
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    await waitFor(() => expect(toast.error).toHaveBeenCalledWith('Invalid credentials'));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Continue' })).toBeEnabled());
    expect(screen.queryByLabelText('Digit 1')).not.toBeInTheDocument();
});
