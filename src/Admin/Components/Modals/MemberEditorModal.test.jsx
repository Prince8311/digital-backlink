import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import MembersPage from '../../Screens/Members';

import axiosInstance from '../../../Services/Middleware/AxiosInstance';
import { getApiEndpoints } from '../../../Services/Api/ApiConfig';

jest.mock('../../../Services/Middleware/AxiosInstance', () => ({ get: jest.fn(), post: jest.fn() }));
const row = { id: '42', email: 'old@example.com', phone: '1234567890', linkedin: 'https://www.linkedin.com/in/example', name: 'Rahul Khan', role: 'CEO', specialty: 'Leadership', description: 'Leads the team', background_image: 'rahul-background.png' };
const list = member => ({ data: { status: 200, totalCount: 1, members: [member] } });
beforeEach(() => {
    axiosInstance.get.mockResolvedValue(list(row));
    axiosInstance.post.mockResolvedValue({ data: { status: 200 } });
});

// Keep directory CSS selectors unsupported by jsdom out of the modal test.
jest.mock('../../../Styles/Admin/MembersStyle', () => ({ MembersPageWrapper: 'div' }));

test('member contact details are prefilled after saving', async () => {
    render(<MembersPage />);
    await screen.findByLabelText('Edit Rahul Khan');
    const edit = () => fireEvent.click(screen.getByLabelText('Edit Rahul Khan'));
    edit();
    expect(screen.getByLabelText(/Description/)).toHaveStyle('height: 80px; min-height: 0; resize: none');
    fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: 'member@example.com' } });
    expect(screen.getByText('Save member')).toBeEnabled();
    fireEvent.change(screen.getByLabelText(/^Contact number/), { target: { value: '+91 0123456789' } });
    axiosInstance.get.mockResolvedValueOnce(list({ ...row, email: 'member@example.com', phone: '+91 0123456789' }));
    fireEvent.click(screen.getByText('Save member'));
    await screen.findByText('Member directory');
    await waitFor(() => expect(screen.queryByLabelText('Member details')).not.toBeInTheDocument());
    const [url, body, config] = axiosInstance.post.mock.calls[0];
    expect(url).toBe(getApiEndpoints().insertMember);
    expect(config.params.intent).toBe('update');
    expect(body.get('phone')).toBe('+91 0123456789');
    expect(body.get('id')).toBe('42');
    expect(body.has('profile')).toBe(false);
    expect(body.has('background')).toBe(false);
    fireEvent.click(await screen.findByLabelText('Edit Rahul Khan'));
    expect(screen.getByLabelText(/^Email/)).toHaveValue('member@example.com');
    expect(screen.getByLabelText(/^Contact number/)).toHaveValue('+91 0123456789');
    expect(screen.getByText('Save member')).toBeDisabled();
});

test('view, edit and delete use the selected directory member', async () => {
    render(<MembersPage />);
    await screen.findByLabelText('Edit Rahul Khan');
    const click = name => fireEvent.click(screen.getByText(name));
    fireEvent.click(screen.getByLabelText('View Rahul Khan'));
    expect(screen.getByText(row.email)).toHaveAttribute('href', 'mailto:' + row.email);
    expect(screen.getByText(row.phone)).toHaveAttribute('href', 'tel:' + row.phone);
    expect(screen.getByText(row.linkedin)).toHaveAttribute('href', row.linkedin);
    expect(screen.getByText(row.id)).toBeInTheDocument();
    click('Edit member');
    const name = screen.getByDisplayValue('Rahul Khan');
    const save = screen.getByText('Save member');
    expect(save).toBeDisabled();
    expect(screen.getByAltText('Background preview').src).toContain('rahul-background.png');
    expect(screen.getByLabelText('Profile photo')).toHaveAttribute('name', 'image');
    expect(screen.getByLabelText('Background image')).toHaveAttribute('name', 'coverImage');
    const link = screen.getByLabelText(/^LinkedIn URL/);
    fireEvent.change(link, { target: { value: 'https://example.com/in/test' } });
    expect(save).toBeDisabled();
    fireEvent.change(link, { target: { value: 'https://www.linkedin.com/in/test' } });
    expect(save).toBeEnabled();
    fireEvent.change(link, { target: { value: '' } });
    expect(save).toBeDisabled();
    fireEvent.change(link, { target: { value: row.linkedin } });
    fireEvent.change(name, { target: { value: 'Updated member' } });
    expect(save).toBeEnabled();
    axiosInstance.get.mockResolvedValueOnce(list({ ...row, name: 'Updated member' }));
    fireEvent.click(save);
    fireEvent.click(await screen.findByLabelText('Delete Updated member'));
    click('Delete member');
    expect(screen.queryByText('Updated member')).not.toBeInTheDocument();
    click('Add new member');
    expect(screen.getByPlaceholderText('Enter member name')).toHaveValue('');
    expect(screen.getByText('Save member')).toBeDisabled();
});

test('add submits both files and preserves the form on rejection', async () => {
    axiosInstance.post.mockRejectedValueOnce({ response: { data: { message: 'Email already used' } } });
    render(<MembersPage />);
    await screen.findByLabelText('Edit Rahul Khan');
    fireEvent.click(screen.getByText('Add new member'));
    for (const [label, value] of [[/^Name/, 'Alex'], [/^Role/, 'Lead'], [/^Specialty/, 'SEO'], [/^Description/, 'Audit'], [/^Email/, 'alex@example.com']]) {
        fireEvent.change(screen.getByLabelText(label), { target: { value } });
    }
    expect(screen.getByText('Save member')).toBeDisabled();
    fireEvent.change(screen.getByLabelText(/^LinkedIn URL/), { target: { value: row.linkedin } });
    expect(screen.getByText('Save member')).toBeDisabled();
    fireEvent.change(screen.getByLabelText(/^Contact number/), { target: { value: row.phone } });
    expect(screen.getByText('Save member')).toBeEnabled();
    for (const label of [/Profile photo/, /Background image/]) {
        const input = screen.getByLabelText(label);
        expect(input).not.toBeRequired();
        const file = new File(['image'], input.name + '.png', { type: 'image/png' });
        fireEvent.change(input, { target: { files: [file] } });
        await waitFor(() => expect(input).toBeEnabled());
    }
    fireEvent.submit(screen.getByLabelText('Member details'));
    await screen.findByText('Email already used');
    const [url, body, config] = axiosInstance.post.mock.calls[0];
    expect(url).toBe(getApiEndpoints().insertMember);
    expect(config.params.intent).toBe('add');
    expect(body.has('id')).toBe(false);
    expect(body.get('profile').name).toBe('image.png');
    expect(body.get('background').name).toBe('coverImage.png');
    expect(screen.getByDisplayValue('alex@example.com')).toBeInTheDocument();
});
