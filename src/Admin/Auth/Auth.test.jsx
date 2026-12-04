import { fireEvent, render, screen } from '@testing-library/react';
import AuthPage from './Auth';

jest.mock('react-router-dom', () => ({ Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a> }));
// These are interaction tests; the legacy JSDOM CSS engine cannot parse modern focus selectors.
jest.mock('../../Styles/Admin/AuthStyle', () => ({ AuthPageWrapper: ({ children }) => <div>{children}</div> }));

const signIn = (identity = 'sou@example.com') => {
    fireEvent.change(screen.getByLabelText('Email or phone number'), { target: { value: identity } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'example-password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
};

test('toggles password visibility and rejects an invalid account identifier', () => {
    render(<AuthPage />);
    const password = screen.getByLabelText('Password');
    expect(password).toHaveAttribute('type', 'password');
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(password).toHaveAttribute('type', 'text');
    fireEvent.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(password).toHaveAttribute('type', 'password');
    signIn('invalid');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address or phone number.');
    expect(screen.queryByLabelText('Digit 1')).not.toBeInTheDocument();
});

test('accepts a phone number, supports pasted OTPs, and completes only a static preview', () => {
    render(<AuthPage />);
    signIn('+91 98765 43210');
    expect(screen.getByText('sou**zac@gmail.com')).toBeInTheDocument();
    expect(screen.getByLabelText('Digit 1')).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Verify code' })).toBeDisabled();
    fireEvent.paste(screen.getByLabelText('Digit 1'), { clipboardData: { getData: () => '12abcd' } });
    expect(screen.getByRole('button', { name: 'Verify code' })).toBeDisabled();
    fireEvent.focus(screen.getByLabelText('Digit 1'));
    fireEvent.paste(screen.getByLabelText('Digit 1'), { clipboardData: { getData: () => '123456' } });
    expect(screen.getByLabelText('Digit 6')).toHaveValue('6');
    fireEvent.click(screen.getByRole('button', { name: 'Verify code' }));
    expect(screen.getByRole('heading', { name: 'Demo complete.' })).toBeInTheDocument();
    expect(screen.getByText(/No account has been authenticated/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Back to sign in' }));
    expect(screen.getByLabelText('Password')).toHaveValue('');
    expect(screen.getByLabelText('Email or phone number')).toHaveValue('+91 98765 43210');
});

test('resend explains the demo and returning to sign-in clears the code', () => {
    render(<AuthPage />);
    signIn();
    fireEvent.click(screen.getByRole('button', { name: 'Resend code' }));
    expect(screen.getByRole('status')).toHaveTextContent('No email is sent');
    fireEvent.paste(screen.getByLabelText('Digit 1'), { clipboardData: { getData: () => '123456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Back to sign in' }));
    signIn();
    expect(screen.getByLabelText('Digit 1')).toHaveValue('');
    expect(screen.getByRole('button', { name: 'Verify code' })).toBeDisabled();
});
